import { Router } from "express";
import jwt from "jsonwebtoken";
import { body, validationResult } from "express-validator";
import User from "../models/User.js";
import { env } from "../config/env.js";

const router = Router();

const cookieOptions = {
  httpOnly: true,
  sameSite: env.NODE_ENV === "production" ? "none" : "lax",
  secure: env.NODE_ENV === "production",
};

const validate = (req, res) => {
  const result = validationResult(req);
  return result.isEmpty() ? false : (res.status(422).json({ success: false, message: result.array()[0].msg, errors: result.array() }), true);
};

const sendSession = (res, user, status = 200) => {
  const token = jwt.sign(
    { userId: user._id, role: user.role },
    env.JWT_SECRET,
    { expiresIn: "7d" }
  );
  res.cookie("token", token, {
    ...cookieOptions,
    maxAge: 604800000,
  });
  return res.status(status).json({ success: true, token, user: user.toSafeObject() });
};

// ── Register ──────────────────────────────────────────────────────────────────
router.post(
  "/register",
  [
    body("name").trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
    body("email").isEmail().withMessage("A valid email is required").normalizeEmail(),
    body("phone").trim().matches(/^\d{10}$/).withMessage("Phone must be 10 digits"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
    body("role").optional().isIn(["user", "seller"]).withMessage("Invalid role"),
  ],
  async (req, res, next) => {
    try {
      if (validate(req, res)) return;
      const { name, email, phone, password, role = "user", storeName, storeDescription, storeCategory } = req.body;
      if (await User.exists({ email })) return res.status(409).json({ success: false, message: "An account with this email already exists" });
      const userData = { name, email, phone, password, role };
      if (role === "seller") {
        if (!storeName) return res.status(422).json({ success: false, message: "Store name is required for sellers" });
        userData.storeName = storeName;
        userData.storeDescription = storeDescription;
        userData.storeCategory = storeCategory;
        userData.isApproved = false;
      }
      return sendSession(res, await User.create(userData), 201);
    } catch (error) { next(error); }
  }
);

// ── Login ─────────────────────────────────────────────────────────────────────
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("A valid email is required").normalizeEmail(),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  async (req, res, next) => {
    try {
      if (validate(req, res)) return;
      const user = await User.findOne({ email: req.body.email }).select("+password");
      if (!user || !user.isActive || !(await user.comparePassword(req.body.password))) {
        return res.status(401).json({ success: false, message: "Invalid email or password" });
      }
      return sendSession(res, user);
    } catch (error) { next(error); }
  }
);

// ── Logout ────────────────────────────────────────────────────────────────────
router.post("/logout", (req, res) => { res.clearCookie("token", cookieOptions); res.json({ success: true }); });

// ── Forgot Password ───────────────────────────────────────────────────────────
router.post(
  "/forgot-password",
  [body("email").isEmail().withMessage("A valid email is required").normalizeEmail()],
  (req, res) => {
    if (validate(req, res)) return;
    res.json({ success: true, message: "If an account exists, password reset instructions will be sent." });
  }
);

export default router;
