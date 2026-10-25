import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import orderRoutes from "./routes/order.routes.js";
import userRoutes from "./routes/user.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import sellerRoutes from "./routes/seller.routes.js";
import aiRoutes from "./routes/ai.routes.js";
import { env } from "./config/env.js";

const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      // Non-browser clients do not send Origin. Browser origins must be explicit
      // because credentials are enabled.
      if (!origin) return callback(null, true);
      if (env.CLIENT_ORIGINS.includes(origin)) {
        return callback(null, true);
      }
      const error = new Error("CORS origin is not allowed");
      error.status = 403;
      return callback(error);
    },
    credentials: true,
  })
);
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({ success: true, message: "🚀 LocalDukaan.ai Backend Running" });
});

app.get("/api/health", (req, res) => res.json({ success: true, message: "API is healthy" }));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/seller", sellerRoutes);
app.use("/api/ai", aiRoutes);

app.use((req, res) => res.status(404).json({ success: false, message: "Route not found" }));
app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({ success: false, message: error.message || "Internal server error" });
});

export default app;
