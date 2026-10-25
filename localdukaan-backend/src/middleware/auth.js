import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { env } from "../config/env.js";
import User from "../models/User.js";

const getToken = (req) =>
  req.cookies?.token || req.headers.authorization?.replace(/^Bearer\s+/i, "");

const verifyToken = (token) => {
  const decoded = jwt.verify(token, env.JWT_SECRET);
  const userId = decoded.userId || decoded.id || decoded._id;

  if (!userId || !mongoose.isValidObjectId(userId)) {
    throw new Error("Invalid authentication token");
  }

  return { decoded, userId: String(userId) };
};

const loadActiveUser = async (userId) =>
  // `$ne: false` keeps pre-Phase-1 accounts (which have no stored isActive
  // field yet) working while still rejecting explicitly deactivated accounts.
  User.findOne({ _id: userId, isActive: { $ne: false } }).select("_id role isActive");

export const requireAuth = async (req, res, next) => {
  const token = getToken(req);
  if (!token) return res.status(401).json({ success: false, message: "Authentication is required" });

  try {
    const { userId } = verifyToken(token);
    const user = await loadActiveUser(userId);

    if (!user) {
      return res.status(401).json({ success: false, message: "Your account is unavailable. Please sign in again." });
    }

    // Use the current database role rather than a potentially stale JWT claim.
    req.userId = String(user._id);
    req.userRole = user.role;
    req.user = user;
    return next();
  } catch {
    return res.status(401).json({ success: false, message: "Your session has expired. Please sign in again." });
  }
};

export const requireRole = (...roles) => (req, res, next) => {
  if (!roles.includes(req.userRole)) {
    return res.status(403).json({ success: false, message: "You do not have permission to perform this action." });
  }
  return next();
};

export const optionalAuth = async (req, res, next) => {
  const token = getToken(req);

  if (!token) return next();

  try {
    const { userId } = verifyToken(token);
    const user = await loadActiveUser(userId);

    if (user) {
      req.userId = String(user._id);
      req.userRole = user.role;
      req.user = user;
    }
  } catch {
    // Optional authentication must not turn public endpoints into auth failures.
  }

  return next();
};

export const requireAdmin = [requireAuth, requireRole("admin")];
export const requireSeller = [requireAuth, requireRole("seller", "admin")];
export const requireDelivery = [requireAuth, requireRole("delivery")];

