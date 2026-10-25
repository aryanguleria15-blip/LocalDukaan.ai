
import { Router } from "express";
import crypto from "node:crypto";
import mongoose from "mongoose";
import { body, param, validationResult } from "express-validator";

import Order from "../models/Order.js";
import { requireAuth, requireDelivery } from "../middleware/auth.js";
import {
  getRazorpay,
  getRazorpayKeyId,
} from "../services/razorpay.js";

const router = Router();

const TRACKING_STATUSES = [
  "Confirmed",
  "Processing",
  "Picked Up",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];
const TERMINAL_ORDER_STATUSES = ["Delivered", "Cancelled"];
const IN_PROGRESS_DELIVERY_STATUSES = ["Picked Up", "Out for Delivery"];
const DELIVERY_STATUS_TRANSITIONS = {
  Confirmed: "Processing",
  Processing: "Picked Up",
  "Picked Up": "Out for Delivery",
  "Out for Delivery": "Delivered",
};

const getPartnerAssignmentTime = (history = [], partnerId) => {
  const assignments = history.filter(
    (entry) => String(entry.deliveryPartnerId) === String(partnerId)
  );

  if (assignments.length === 0) return null;

  return assignments.reduce((latest, entry) => (
    new Date(entry.assignedAt) > new Date(latest.assignedAt) ? entry : latest
  )).assignedAt;
};

// This intentionally exposes only information a currently assigned partner
// needs to fulfill an order. Payment data and the customer's account record are
// never returned to the delivery dashboard.
const toDeliveryOrder = (order, partnerId) => ({
  _id: order._id,
  status: order.status,
  deliveryOption: order.deliveryOption,
  createdAt: order.createdAt,
  assignedAt: getPartnerAssignmentTime(order.deliveryAssignmentHistory, partnerId),
  items: (order.items || []).map((item) => ({
    name: item.name,
    quantity: item.quantity,
    storeName: item.storeName,
  })),
  address: {
    label: order.address?.label,
    name: order.address?.name,
    phone: order.address?.phone,
    line1: order.address?.line1,
    line2: order.address?.line2,
    city: order.address?.city,
    state: order.address?.state,
    pincode: order.address?.pincode,
  },
});

router.use(requireAuth);

// The authenticated delivery partner can see only orders whose current
// assignment belongs to their verified account. The partner ID is never read
// from a request parameter or request body.
router.get("/delivery/assigned", requireDelivery[1], async (req, res, next) => {
  try {
    const orders = await Order.find({ deliveryPartnerId: req.userId })
      .select("items address deliveryOption status createdAt deliveryAssignmentHistory")
      .sort({ createdAt: -1 })
      .lean();

    const summary = orders.reduce((counts, order) => {
      if (!TERMINAL_ORDER_STATUSES.includes(order.status)) counts.assigned += 1;
      if (IN_PROGRESS_DELIVERY_STATUSES.includes(order.status)) counts.inProgress += 1;
      if (order.status === "Delivered") counts.completed += 1;
      return counts;
    }, { assigned: 0, inProgress: 0, completed: 0 });

    return res.json({
      success: true,
      summary,
      orders: orders.map((order) => toDeliveryOrder(order, req.userId)),
    });
  } catch (error) {
    next(error);
  }
});

// Delivery partners may advance only the currently assigned order by one
// existing status at a time. The status and assignment checks are repeated in
// the atomic update so concurrent reassignment/completion cannot overwrite the
// audit trail or complete an order twice.
router.patch(
  "/:id/delivery-status",
  requireDelivery[1],
  [
    param("id").isMongoId().withMessage("Invalid order ID."),
    body("status")
      .isIn(Object.values(DELIVERY_STATUS_TRANSITIONS))
      .withMessage("Invalid delivery status."),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(422).json({
          success: false,
          message: errors.array()[0].msg,
          errors: errors.array(),
        });
      }

      const order = await Order.findById(req.params.id)
        .select("_id status deliveryPartnerId");

      if (!order) {
        return res.status(404).json({ success: false, message: "Order not found." });
      }

      if (!order.deliveryPartnerId || String(order.deliveryPartnerId) !== String(req.userId)) {
        return res.status(403).json({
          success: false,
          message: "Only the currently assigned delivery partner can update this order.",
        });
      }

      const nextStatus = DELIVERY_STATUS_TRANSITIONS[order.status];
      if (!nextStatus) {
        return res.status(409).json({
          success: false,
          message: `No delivery status update is allowed after ${order.status}.`,
        });
      }

      if (req.body.status !== nextStatus) {
        return res.status(422).json({
          success: false,
          message: `Order status can only change from ${order.status} to ${nextStatus}.`,
        });
      }

      const timestamp = new Date();
      const updatedOrder = await Order.findOneAndUpdate(
        {
          _id: order._id,
          deliveryPartnerId: req.userId,
          status: order.status,
        },
        {
          $set: { status: nextStatus },
          $push: {
            statusHistory: {
              status: nextStatus,
              timestamp,
              actorId: new mongoose.Types.ObjectId(req.userId),
              note: "Updated by the assigned delivery partner",
            },
          },
        },
        { new: true, runValidators: true }
      ).select("_id status statusHistory tracking");

      if (!updatedOrder) {
        return res.status(409).json({
          success: false,
          message: "Order assignment or status changed concurrently. Refresh and try again.",
        });
      }

      const update = {
        orderId: String(updatedOrder._id),
        status: updatedOrder.status,
        statusHistory: updatedOrder.statusHistory,
        tracking: updatedOrder.tracking,
        updatedAt: timestamp,
      };
      req.app.get("io")?.to(`order:${updatedOrder._id}`).emit("tracking:update", update);

      return res.json({
        success: true,
        message: `Order marked as ${nextStatus}.`,
        order: {
          _id: updatedOrder._id,
          status: updatedOrder.status,
          statusHistory: updatedOrder.statusHistory,
        },
      });
    } catch (error) {
      next(error);
    }
  }
);

// List the logged-in customer's orders.
router.get("/", async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.userId })
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (error) {
    next(error);
  }
});

// Read one order.
router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID.",
      });
    }

    const order = await Order.findOne({
      _id: req.params.id,
      user: req.userId,
    }).populate("deliveryPartnerId", "name phone");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    const safeOrder = order.toObject();
    if (safeOrder.deliveryPartnerId) {
      safeOrder.deliveryPartner = safeOrder.deliveryPartnerId;
    }
    delete safeOrder.deliveryPartnerId;
    res.json({ success: true, order: safeOrder });
  } catch (error) {
    next(error);
  }
});

// Get current tracking details for the order's customer or assigned partner.
router.get("/:id/tracking", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID.",
      });
    }

    const order = await Order.findById(req.params.id).select(
      "user deliveryPartnerId status statusHistory tracking address createdAt"
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    const isCustomer = String(order.user) === String(req.userId);
    const isAssignedPartner =
      order.deliveryPartnerId &&
      String(order.deliveryPartnerId) === String(req.userId);

    if (!isCustomer && !isAssignedPartner) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to view this tracking information.",
      });
    }

    res.json({
      success: true,
      tracking: {
        orderId: String(order._id),
        status: order.status,
        statusHistory: order.statusHistory,
        tracking: order.tracking,
        destination: order.address,
      },
    });
  } catch (error) {
    next(error);
  }
});

// Receive a GPS update only from the partner assigned to this order.
router.post(
  "/:id/tracking/location",
  requireDelivery[1],
  [
    body("latitude").isFloat({ min: -90, max: 90 }),
    body("longitude").isFloat({ min: -180, max: 180 }),
    body("etaMinutes").optional().isInt({ min: 0, max: 1440 }),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(422).json({
          success: false,
          message: "Valid latitude and longitude are required.",
        });
      }

      if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid order ID.",
        });
      }

      const order = await Order.findById(req.params.id);

      if (!order) {
        return res.status(404).json({
          success: false,
          message: "Order not found.",
        });
      }

      if (
        !order.deliveryPartnerId ||
        String(order.deliveryPartnerId) !== String(req.userId)
      ) {
        return res.status(403).json({
          success: false,
          message: "Only the assigned delivery partner can update location.",
        });
      }

      if (["Delivered", "Cancelled"].includes(order.status)) {
        return res.status(409).json({
          success: false,
          message: "Tracking is closed for this order.",
        });
      }

      order.tracking.latitude = Number(req.body.latitude);
      order.tracking.longitude = Number(req.body.longitude);
      order.tracking.lastUpdatedAt = new Date();

      if (req.body.etaMinutes !== undefined) {
        order.tracking.etaMinutes = Number(req.body.etaMinutes);
      }

      await order.save();

      
const update = {
  orderId: String(order._id),
  status: order.status,
  statusHistory: order.statusHistory,
  tracking: order.tracking,
  updatedAt: order.tracking.lastUpdatedAt,
};


      // The frontend must join this room through an authenticated
      // Socket.IO connection before it can receive these updates.
      req.app.get("io")?.to(`order:${order._id}`).emit(
        "tracking:update",
        update
      );

      res.json({
        success: true,
        message: "Location updated.",
        update,
      });
    } catch (error) {
      next(error);
    }
  }
);

// Create a LocalDukaan order.
router.post(
  "/",
  [
    body("items").isArray({ min: 1 }),
    body("address").isObject(),
    body("paymentMethod").trim().notEmpty(),
    body("deliveryOption")
      .optional()
      .isIn(["standard", "express"]),
    body("subtotal").isFloat({ min: 0 }),
    body("total").isFloat({ gt: 0 }),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(422).json({
          success: false,
          message: errors.array()[0].msg,
        });
      }

      const items = req.body.items.map((item) => ({
        productId: String(item.id || item.productId),
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        storeName: item.storeName,
        image: item.image,
      }));

      const order = await Order.create({
        items,
        address: req.body.address,
        deliveryOption: req.body.deliveryOption || "standard",
        paymentMethod: req.body.paymentMethod,
        subtotal: req.body.subtotal,
        discount: req.body.discount || 0,
        deliveryFee: req.body.deliveryFee || 0,
        tax: req.body.tax || 0,
        total: req.body.total,
        user: req.userId,
        paymentStatus: "pending",
      });

      res.status(201).json({ success: true, order });
    } catch (error) {
      next(error);
    }
  }
);

// Create Razorpay payment order.
router.post("/:id/payment/create", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID.",
      });
    }

    const order = await Order.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (order.paymentStatus === "paid") {
      return res.status(409).json({
        success: false,
        message: "This order has already been paid.",
      });
    }

    if (!Number.isFinite(order.total) || order.total <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid order amount.",
      });
    }

    const razorpay = getRazorpay();

    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(order.total * 100),
      currency: "INR",
      receipt: String(order._id),
      notes: {
        localDukaanOrderId: String(order._id),
        userId: String(req.userId),
      },
    });

    order.razorpayOrderId = razorpayOrder.id;
    order.paymentMethod = "Razorpay";
    order.paymentStatus = "pending";
    await order.save();

    res.status(201).json({
      success: true,
      keyId: getRazorpayKeyId(),
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      localOrderId: String(order._id),
    });
  } catch (error) {
    next(error);
  }
});

// Verify Razorpay payment signature.
router.post(
  "/:id/payment/verify",
  [
    body("razorpay_order_id").isString().notEmpty(),
    body("razorpay_payment_id").isString().notEmpty(),
    body("razorpay_signature").isString().notEmpty(),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(422).json({
          success: false,
          message: "Payment verification details are incomplete.",
        });
      }

      const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
      } = req.body;

      const order = await Order.findOne({
        _id: req.params.id,
        user: req.userId,
      });

      if (!order) {
        return res.status(404).json({
          success: false,
          message: "Order not found",
        });
      }

      if (order.paymentStatus === "paid") {
        if (order.razorpayPaymentId === razorpay_payment_id) {
          return res.json({
            success: true,
            message: "Payment already verified.",
            order,
          });
        }

        return res.status(409).json({
          success: false,
          message: "This order has already been paid.",
        });
      }

      if (
        !order.razorpayOrderId ||
        order.razorpayOrderId !== razorpay_order_id
      ) {
        return res.status(400).json({
          success: false,
          message: "Razorpay order ID does not match.",
        });
      }

      const secret = process.env.RAZORPAY_KEY_SECRET;

      if (!secret) {
        return res.status(503).json({
          success: false,
          message: "Razorpay credentials are not configured.",
        });
      }

      const expectedSignature = crypto
        .createHmac("sha256", secret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      const supplied = Buffer.from(razorpay_signature, "hex");
      const expected = Buffer.from(expectedSignature, "hex");

      if (
        supplied.length !== expected.length ||
        !crypto.timingSafeEqual(supplied, expected)
      ) {
        return res.status(400).json({
          success: false,
          message: "Payment signature verification failed.",
        });
      }

      order.razorpayPaymentId = razorpay_payment_id;
      order.paymentStatus = "paid";
      order.paidAt = new Date();
      order.status = "Confirmed";

      await order.save();

      res.json({
        success: true,
        message: "Payment verified successfully.",
        order,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
