
import dotenv from "dotenv";

dotenv.config();

const NODE_ENV = process.env.NODE_ENV || "development";
const isProduction = NODE_ENV === "production";
const developmentOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];

const configuredOrigins = [
  ...(process.env.CLIENT_ORIGINS || "").split(","),
  process.env.CLIENT_URL || "",
]
  .map((origin) => origin.trim())
  .filter(Boolean);

const CLIENT_ORIGINS = [...new Set(
  configuredOrigins.length > 0 ? configuredOrigins : developmentOrigins
)];

const JWT_SECRET = process.env.JWT_SECRET || "change-this-development-secret";
const isWeakJwtSecret = (secret) =>
  !secret ||
  secret.length < 32 ||
  [
    "change-this-development-secret",
    "replace-with-a-long-random-secret",
    "development-only-change-me-before-production",
  ].includes(secret);

if (isProduction) {
  const missing = [];

  if (!process.env.MONGODB_URI) missing.push("MONGODB_URI");
  if (isWeakJwtSecret(process.env.JWT_SECRET)) missing.push("JWT_SECRET (at least 32 non-placeholder characters)");
  if (configuredOrigins.length === 0) missing.push("CLIENT_URL or CLIENT_ORIGINS");

  if (missing.length > 0) {
    throw new Error(`Invalid production environment configuration: ${missing.join(", ")}`);
  }
}

export const env = {
  PORT: Number(process.env.PORT) || 5000,
  MONGODB_URI: process.env.MONGODB_URI,
  JWT_SECRET,
  NODE_ENV,
  IS_PRODUCTION: isProduction,
  CLIENT_URL: CLIENT_ORIGINS[0],
  CLIENT_ORIGINS,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || "",

  // Razorpay Test/Live credentials
  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID || "",
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET || "",
  RAZORPAY_WEBHOOK_SECRET: process.env.RAZORPAY_WEBHOOK_SECRET || "",
};
