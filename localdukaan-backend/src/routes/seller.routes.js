import { Router } from "express";
import { body, validationResult } from "express-validator";

import { requireAuth, requireSeller } from "../middleware/auth.js";
import Order from "../models/Order.js";
import User from "../models/User.js";

const router = Router();

router.use(requireAuth);

// GET /api/seller/profile — only the authenticated seller's own store.
router.get("/profile", requireSeller[1], async (req, res, next) => {
  try {
    const seller = await User.findById(req.userId).select("-password");
    if (!seller) return res.status(404).json({ success: false, message: "Seller not found" });
    return res.json({ success: true, seller: seller.toSafeObject() });
  } catch (error) {
    return next(error);
  }
});

// PATCH /api/seller/profile — update only the authenticated seller's details.
router.patch(
  "/profile",
  requireSeller[1],
  [
    body("storeName").optional().trim().isLength({ min: 2, max: 100 })
      .withMessage("Store name must be between 2 and 100 characters."),
    body("storeDescription").optional().trim().isLength({ max: 1000 })
      .withMessage("Store description cannot exceed 1000 characters."),
    body("storeCategory").optional().trim().isLength({ max: 100 })
      .withMessage("Store category cannot exceed 100 characters."),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(422).json({ success: false, message: errors.array()[0].msg });
      }

      const updates = {};
      for (const field of ["storeName", "storeDescription", "storeCategory"]) {
        if (req.body[field] !== undefined) updates[field] = req.body[field];
      }
      if (Object.keys(updates).length === 0) {
        return res.status(422).json({ success: false, message: "Provide at least one store field to update." });
      }

      const seller = await User.findByIdAndUpdate(
        req.userId,
        { $set: updates },
        { new: true }
      ).select("-password");
      return res.json({ success: true, seller: seller.toSafeObject() });
    } catch (error) {
      return next(error);
    }
  }
);

// The current order schema records storeName per purchased item, but has no
// seller/product relation. These are the data-backed stats available today;
// catalogue counts remain unavailable until a product model is introduced.
router.get("/stats", requireSeller[1], async (req, res, next) => {
  try {
    const seller = await User.findById(req.userId).select("storeName").lean();
    const storeName = seller?.storeName?.trim();

    if (!storeName) {
      return res.json({
        success: true,
        stats: { totalOrders: 0, totalRevenue: 0, totalProducts: 0, pendingOrders: 0 },
        catalogueAvailable: false,
      });
    }

    const [summary, totalOrders, pendingOrders] = await Promise.all([
      Order.aggregate([
      { $unwind: "$items" },
      { $match: { "items.storeName": storeName } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: { $multiply: ["$items.price", "$items.quantity"] } },
        },
      },
      {
        $project: {
          totalRevenue: { $round: ["$totalRevenue", 2] },
        },
      },
      ]),
      Order.countDocuments({ "items.storeName": storeName }),
      Order.countDocuments({
        "items.storeName": storeName,
        status: { $in: ["Confirmed", "Processing"] },
      }),
    ]);

    return res.json({
      success: true,
      stats: {
        totalOrders,
        totalRevenue: summary?.totalRevenue || 0,
        totalProducts: 0,
        pendingOrders,
      },
      catalogueAvailable: false,
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
