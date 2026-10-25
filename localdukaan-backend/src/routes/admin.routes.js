import { Router } from "express";
import mongoose from "mongoose";
import { randomUUID } from "node:crypto";
import { body, param, query, validationResult } from "express-validator";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import User from "../models/User.js";
import Order from "../models/Order.js";

const router = Router();
const TERMINAL_ORDER_STATUSES = ["Delivered", "Cancelled"];
const PARTNER_LOCK_DURATION_MS = 15_000;

const validate = (req, res) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return false;

  res.status(422).json({
    success: false,
    message: errors.array()[0].msg,
    errors: errors.array(),
  });
  return true;
};

const paginationRules = [
  query("page").optional().isInt({ min: 1 }).withMessage("Page must be a positive integer").toInt(),
  query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("Limit must be between 1 and 100").toInt(),
];

const getPagination = (req) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 25;
  return { page, limit, skip: (page - 1) * limit };
};

const toPartnerSummary = (partner, assignmentCount = 0) => ({
  _id: partner._id,
  name: partner.name,
  email: partner.email,
  phone: partner.phone,
  role: partner.role,
  isActive: partner.isActive !== false,
  createdAt: partner.createdAt,
  assignmentCount,
});

// Deliberately omit addresses, password fields, session data, and any delivery
// tracking/payment data from the general admin lists.
const toAdminUserSummary = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  isActive: user.isActive !== false,
  storeName: user.storeName,
  storeDescription: user.storeDescription,
  storeCategory: user.storeCategory,
  isApproved: user.isApproved,
  createdAt: user.createdAt,
});

const toAssignableOrder = (order) => ({
  _id: order._id,
  status: order.status,
  deliveryOption: order.deliveryOption,
  total: order.total,
  createdAt: order.createdAt,
  deliveryPartner: order.deliveryPartnerId
    ? toPartnerSummary(order.deliveryPartnerId)
    : null,
});

// MongoDB transactions need a replica set. The app must also run safely against
// a standalone local MongoDB instance, so these short leases serialize changes
// that involve both a partner document and an order document. A stale lease can
// be recovered automatically after its expiry if a process exits unexpectedly.
const acquireDeliveryPartnerLock = async (partnerId, { requireActive = true } = {}) => {
  const token = randomUUID();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + PARTNER_LOCK_DURATION_MS);
  const partner = await User.findOneAndUpdate(
    {
      _id: partnerId,
      role: "delivery",
      ...(requireActive ? { isActive: { $ne: false } } : {}),
      $or: [
        { deliveryAssignmentLockToken: null },
        { deliveryAssignmentLockExpiresAt: { $lte: now } },
      ],
    },
    {
      $set: {
        deliveryAssignmentLockToken: token,
        deliveryAssignmentLockExpiresAt: expiresAt,
      },
    },
    { new: true, runValidators: true }
  ).select("name email phone role isActive createdAt");

  return { partner, token };
};

const releaseDeliveryPartnerLock = (partnerId, token) => User.updateOne(
  { _id: partnerId, deliveryAssignmentLockToken: token },
  { $set: { deliveryAssignmentLockToken: null, deliveryAssignmentLockExpiresAt: null } }
);

// ── All admin routes require auth + admin role ─────────────────────────────
router.use(requireAuth);

// Delivery-partner management is admin-only. Passwords are written only while
// creating an account and are never selected or returned in API responses.
router.get("/delivery-partners", requireAdmin[1], paginationRules, async (req, res, next) => {
  try {
    if (validate(req, res)) return;
    const { page, limit, skip } = getPagination(req);

    const [partners, total] = await Promise.all([
      User.find({ role: "delivery" })
        .select("name email phone role isActive createdAt")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      User.countDocuments({ role: "delivery" }),
    ]);

    const partnerIds = partners.map((partner) => partner._id);
    const assignmentCounts = partnerIds.length === 0
      ? []
      : await Order.aggregate([
        {
          $match: {
            deliveryPartnerId: { $in: partnerIds },
            status: { $nin: TERMINAL_ORDER_STATUSES },
          },
        },
        { $group: { _id: "$deliveryPartnerId", count: { $sum: 1 } } },
      ]);
    const assignmentCountByPartner = new Map(
      assignmentCounts.map((entry) => [String(entry._id), entry.count])
    );

    res.json({
      success: true,
      partners: partners.map((partner) => toPartnerSummary(
        partner,
        assignmentCountByPartner.get(String(partner._id)) || 0
      )),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) { next(error); }
});

router.post(
  "/delivery-partners",
  requireAdmin[1],
  [
    body("name").trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
    body("email").isEmail().withMessage("A valid email is required").normalizeEmail(),
    body("phone").trim().matches(/^\d{10}$/).withMessage("Phone must be 10 digits"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  ],
  async (req, res, next) => {
    try {
      if (validate(req, res)) return;
      const { name, email, phone, password } = req.body;

      if (await User.exists({ email })) {
        return res.status(409).json({ success: false, message: "An account with this email already exists" });
      }

      const partner = await User.create({
        name,
        email,
        phone,
        password,
        role: "delivery",
        isActive: true,
      });

      return res.status(201).json({
        success: true,
        partner: toPartnerSummary(partner),
      });
    } catch (error) {
      // The unique email index is the authority under concurrent create calls.
      if (error?.code === 11000) {
        return res.status(409).json({ success: false, message: "An account with this email already exists" });
      }
      next(error);
    }
  }
);

router.patch(
  "/delivery-partners/:id/status",
  requireAdmin[1],
  [
    param("id").isMongoId().withMessage("Invalid delivery partner ID"),
    body("isActive").isBoolean().withMessage("isActive must be a boolean").toBoolean(),
  ],
  async (req, res, next) => {
    try {
      if (validate(req, res)) return;

      const { partner, token } = await acquireDeliveryPartnerLock(req.params.id, { requireActive: false });
      if (!partner) {
        const existingPartner = await User.exists({ _id: req.params.id, role: "delivery" });
        return res.status(existingPartner ? 409 : 404).json({
          success: false,
          message: existingPartner
            ? "This delivery partner is being assigned or updated. Please try again."
            : "Delivery partner not found",
        });
      }

      try {
        if (req.body.isActive || partner.isActive === false) {
          const updatedPartner = await User.findOneAndUpdate(
            { _id: partner._id, role: "delivery", deliveryAssignmentLockToken: token },
            {
              $set: {
                isActive: Boolean(req.body.isActive),
                deliveryAssignmentLockToken: null,
                deliveryAssignmentLockExpiresAt: null,
              },
            },
            { new: true, runValidators: true }
          ).select("name email phone role isActive createdAt");
          if (!updatedPartner) {
            return res.status(409).json({ success: false, message: "Delivery partner status changed. Please refresh and try again." });
          }
          return res.json({ success: true, partner: toPartnerSummary(updatedPartner) });
        }

        const activeAssignmentCount = await Order.countDocuments({
          deliveryPartnerId: partner._id,
          status: { $nin: TERMINAL_ORDER_STATUSES },
        });

        if (activeAssignmentCount > 0) {
          return res.status(409).json({
            success: false,
            message: `Reassign ${activeAssignmentCount} active order(s) before deactivating this delivery partner.`,
          });
        }

        const deactivatedPartner = await User.findOneAndUpdate(
          {
            _id: partner._id,
            role: "delivery",
            isActive: { $ne: false },
            deliveryAssignmentLockToken: token,
          },
          {
            $set: {
              isActive: false,
              deliveryAssignmentLockToken: null,
              deliveryAssignmentLockExpiresAt: null,
            },
          },
          { new: true, runValidators: true }
        ).select("name email phone role isActive createdAt");
        if (!deactivatedPartner) {
          return res.status(409).json({ success: false, message: "Delivery partner status changed. Please refresh and try again." });
        }

        return res.json({ success: true, partner: toPartnerSummary(deactivatedPartner) });
      } finally {
        // The matched token prevents this cleanup from clearing a later lease.
        await releaseDeliveryPartnerLock(partner._id, token);
      }

    } catch (error) { next(error); }
  }
);

// Lists non-terminal orders without customer addresses, phone numbers, or item
// data. Both unassigned and already-assigned orders can be selected for admin
// assignment or reassignment.
router.get(
  "/orders/delivery-eligible",
  requireAdmin[1],
  [
    ...paginationRules,
    query("assignment").optional().isIn(["all", "unassigned", "assigned"])
      .withMessage("Assignment filter must be all, unassigned, or assigned"),
  ],
  async (req, res, next) => {
    try {
      if (validate(req, res)) return;
      const { page, limit, skip } = getPagination(req);
      const filter = { status: { $nin: TERMINAL_ORDER_STATUSES } };

      if (req.query.assignment === "unassigned") filter.deliveryPartnerId = null;
      if (req.query.assignment === "assigned") filter.deliveryPartnerId = { $ne: null };

      const [orders, total] = await Promise.all([
        Order.find(filter)
          .select("status deliveryOption total createdAt deliveryPartnerId")
          .populate({ path: "deliveryPartnerId", select: "name email phone role isActive createdAt" })
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit),
        Order.countDocuments(filter),
      ]);

      return res.json({
        success: true,
        orders: orders.map(toAssignableOrder),
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      });
    } catch (error) { next(error); }
  }
);

router.patch(
  "/orders/:id/delivery-partner",
  requireAdmin[1],
  [
    param("id").isMongoId().withMessage("Invalid order ID"),
    body("deliveryPartnerId").isMongoId().withMessage("Invalid delivery partner ID"),
  ],
  async (req, res, next) => {
    try {
      if (validate(req, res)) return;

      const order = await Order.findById(req.params.id);
      if (!order) {
        return res.status(404).json({ success: false, message: "Order not found" });
      }
      if (TERMINAL_ORDER_STATUSES.includes(order.status)) {
        return res.status(409).json({
          success: false,
          message: "Delivered or cancelled orders cannot be assigned.",
        });
      }
      const { partner, token } = await acquireDeliveryPartnerLock(req.body.deliveryPartnerId);
      if (!partner) {
        const existingPartner = await User.exists({ _id: req.body.deliveryPartnerId, role: "delivery" });
        return res.status(existingPartner ? 409 : 422).json({
          success: false,
          message: existingPartner
            ? "Delivery partner must be active and is not currently being updated."
            : "Delivery partner must be an active delivery account.",
        });
      }

      try {
        const latestOrder = await Order.findById(req.params.id);
        if (!latestOrder) {
          return res.status(404).json({ success: false, message: "Order not found" });
        }
        if (TERMINAL_ORDER_STATUSES.includes(latestOrder.status)) {
          return res.status(409).json({ success: false, message: "Delivered or cancelled orders cannot be assigned." });
        }

        const previousDeliveryPartnerId = latestOrder.deliveryPartnerId;
        if (previousDeliveryPartnerId && String(previousDeliveryPartnerId) === String(partner._id)) {
          return res.json({
            success: true,
            message: "Order is already assigned to this delivery partner.",
            order: toAssignableOrder({ ...latestOrder.toObject(), deliveryPartnerId: partner }),
          });
        }

        const reassigned = Boolean(previousDeliveryPartnerId);
        const updatedOrder = await Order.findOneAndUpdate(
          {
            _id: latestOrder._id,
            status: { $nin: TERMINAL_ORDER_STATUSES },
            // Conditional write prevents competing admin requests from replacing
            // an assignment or losing an audit entry.
            deliveryPartnerId: previousDeliveryPartnerId || null,
          },
          {
            $set: { deliveryPartnerId: partner._id },
            $push: {
              deliveryAssignmentHistory: {
                action: reassigned ? "reassigned" : "assigned",
                deliveryPartnerId: partner._id,
                previousDeliveryPartnerId: previousDeliveryPartnerId || null,
                assignedBy: new mongoose.Types.ObjectId(req.userId),
                assignedAt: new Date(),
              },
            },
          },
          { new: true, runValidators: true }
        );

        if (!updatedOrder) {
          return res.status(409).json({
            success: false,
            message: "Order assignment changed concurrently. Refresh and try again.",
          });
        }

        const assignment = {
          orderId: String(updatedOrder._id),
          deliveryPartner: { _id: String(partner._id), name: partner.name },
          reassigned,
        };
        // Emit only after the conditional write and audit entry have persisted.
        req.app.get("io")?.to(`order:${updatedOrder._id}`).emit("delivery:assignment", assignment);

        return res.json({
          success: true,
          message: reassigned ? "Order reassigned successfully." : "Order assigned successfully.",
          order: toAssignableOrder({ ...updatedOrder.toObject(), deliveryPartnerId: partner }),
        });
      } finally {
        await releaseDeliveryPartnerLock(partner._id, token);
      }
    } catch (error) { next(error); }
  }
);

// GET /api/admin/users — list all users
router.get("/users", requireAdmin[1], async (req, res, next) => {
  try {
    const users = await User.find()
      .select("name email phone role isActive storeName storeDescription storeCategory isApproved createdAt")
      .sort({ createdAt: -1 });
    res.json({ success: true, users: users.map(toAdminUserSummary) });
  } catch (error) { next(error); }
});

// GET /api/admin/sellers — list pending sellers
router.get("/sellers", requireAdmin[1], async (req, res, next) => {
  try {
    const sellers = await User.find({ role: "seller" })
      .select("name email phone role isActive storeName storeDescription storeCategory isApproved createdAt")
      .sort({ createdAt: -1 });
    res.json({ success: true, sellers: sellers.map(toAdminUserSummary) });
  } catch (error) { next(error); }
});

// PATCH /api/admin/sellers/:id/approve — approve a seller
router.patch("/sellers/:id/approve", requireAdmin[1], async (req, res, next) => {
  try {
    const seller = await User.findOneAndUpdate(
      { _id: req.params.id, role: "seller" },
      { isApproved: true },
      { new: true }
    ).select("name email phone role isActive storeName storeDescription storeCategory isApproved createdAt");
    if (!seller) return res.status(404).json({ success: false, message: "Seller not found" });
    res.json({ success: true, seller: toAdminUserSummary(seller) });
  } catch (error) { next(error); }
});

// PATCH /api/admin/sellers/:id/reject — reject/unapprove a seller
router.patch("/sellers/:id/reject", requireAdmin[1], async (req, res, next) => {
  try {
    const seller = await User.findOneAndUpdate(
      { _id: req.params.id, role: "seller" },
      { isApproved: false },
      { new: true }
    ).select("name email phone role isActive storeName storeDescription storeCategory isApproved createdAt");
    if (!seller) return res.status(404).json({ success: false, message: "Seller not found" });
    res.json({ success: true, seller: toAdminUserSummary(seller) });
  } catch (error) { next(error); }
});

// DELETE /api/admin/users/:id — delete a user
router.delete("/users/:id", requireAdmin[1], async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(422).json({ success: false, message: "Invalid user ID" });
    }
    if (req.params.id === req.userId) return res.status(400).json({ success: false, message: "Cannot delete your own account" });
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    if (user.role === "delivery") {
      return res.status(409).json({
        success: false,
        message: "Delivery partners cannot be deleted. Reassign active orders, then deactivate the account.",
      });
    }
    await user.deleteOne();
    res.json({ success: true });
  } catch (error) { next(error); }
});

// GET /api/admin/stats — dashboard stats
router.get("/stats", requireAdmin[1], async (req, res, next) => {
  try {
    const [totalUsers, totalSellers, pendingSellers, totalDeliveryPartners, activeDeliveryPartners] = await Promise.all([
      User.countDocuments({ role: "user" }),
      User.countDocuments({ role: "seller" }),
      User.countDocuments({ role: "seller", isApproved: false }),
      User.countDocuments({ role: "delivery" }),
      User.countDocuments({ role: "delivery", isActive: { $ne: false } }),
    ]);
    res.json({ success: true, stats: { totalUsers, totalSellers, pendingSellers, totalDeliveryPartners, activeDeliveryPartners } });
  } catch (error) { next(error); }
});

export default router;
