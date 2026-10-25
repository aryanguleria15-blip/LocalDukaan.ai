
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    items: [
      {
        productId: { type: String, required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true, min: 0 },
        quantity: { type: Number, required: true, min: 1 },
        storeName: String,
        image: String,
      },
    ],

    address: {
      label: String,
      name: String,
      phone: String,
      line1: String,
      line2: String,
      city: String,
      state: String,
      pincode: String,
    },

    deliveryOption: {
      type: String,
      enum: ["standard", "express"],
      default: "standard",
    },

    paymentMethod: {
      type: String,
      required: true,
    },

    subtotal: { type: Number, required: true, min: 0 },
    discount: { type: Number, default: 0, min: 0 },
    deliveryFee: { type: Number, default: 0, min: 0 },
    tax: { type: Number, default: 0, min: 0 },
    total: { type: Number, required: true, min: 0 },

    status: {
      type: String,
      enum: [
        "Confirmed",
        "Processing",
        "Picked Up",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
      ],
      default: "Confirmed",
    },

    // Razorpay payment details
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
      index: true,
    },

    razorpayOrderId: {
      type: String,
      default: null,
      index: true,
    },

    razorpayPaymentId: {
      type: String,
      default: null,
      index: true,
    },

    paidAt: {
      type: Date,
      default: null,
    },

    // Delivery partner assigned to this order
    deliveryPartnerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    // Assignment audit trail. This is intentionally separate from the customer
    // delivery-status timeline so assigning a partner does not change status.
    deliveryAssignmentHistory: [
      {
        action: {
          type: String,
          enum: ["assigned", "reassigned"],
          required: true,
        },
        deliveryPartnerId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        previousDeliveryPartnerId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          default: null,
        },
        assignedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
        assignedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    // Most recent delivery partner GPS location
    tracking: {
      latitude: {
        type: Number,
        min: -90,
        max: 90,
        default: null,
      },
      longitude: {
        type: Number,
        min: -180,
        max: 180,
        default: null,
      },
      lastUpdatedAt: {
        type: Date,
        default: null,
      },
      etaMinutes: {
        type: Number,
        min: 0,
        default: null,
      },
    },

    // Timeline of delivery status changes
    statusHistory: [
      {
        status: {
          type: String,
          enum: [
            "Confirmed",
            "Processing",
            "Picked Up",
            "Out for Delivery",
            "Delivered",
            "Cancelled",
          ],
          required: true,
        },
        timestamp: {
          type: Date,
          default: Date.now,
        },
                // Identifies the account that performed the status change.
        // Initial customer-created entries leave this empty.
        actorId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          default: null,
        },
        note: {
          type: String,
          maxlength: 250,
          default: "",
        },
      },
    ],
  },
  { timestamps: true }
);

// Add an initial timeline entry when a new order is created.
orderSchema.pre("save", function () {
  if (this.isNew && this.statusHistory.length === 0) {
    this.statusHistory.push({
      status: this.status,
      timestamp: new Date(),
      note: "Order created",
    });
  }
});

export default mongoose.model("Order", orderSchema);
