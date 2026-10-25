
import http from "node:http";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { Server } from "socket.io";

import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";
import Order from "./models/Order.js";
import User from "./models/User.js";

const startServer = async () => {
  await connectDB();

  const httpServer = http.createServer(app);

  const io = new Server(httpServer, {
    cors: {
      origin: env.CLIENT_ORIGINS,
      methods: ["GET", "POST"],
      credentials: true,
    },
    // Socket.IO's CORS headers do not by themselves reject every WebSocket
    // handshake, so enforce the same explicit origin policy as Express.
    allowRequest: (request, callback) => {
      const origin = request.headers.origin;
      callback(null, !origin || env.CLIENT_ORIGINS.includes(origin));
    },
  });

  app.set("io", io);

  // Authenticate Socket.IO connections using the existing login JWT.
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token;

      if (!token) {
        return next(new Error("Authentication required"));
      }

      const decoded = jwt.verify(token, env.JWT_SECRET);
      const userId = decoded.userId || decoded.id || decoded._id;

      if (!userId || !mongoose.isValidObjectId(userId)) {
        return next(new Error("Invalid authentication token"));
      }

      const user = await User.findOne({ _id: userId, isActive: { $ne: false } })
        .select("_id role isActive");

      if (!user) {
        return next(new Error("Account is unavailable"));
      }

      socket.userId = String(user._id);
      socket.userRole = user.role;
      next();
    } catch {
      next(new Error("Invalid or expired authentication token"));
    }
  });

  io.on("connection", (socket) => {
    console.log(`Authenticated tracking client connected: ${socket.id}`);

    // Join only after verifying that this user can access the order.
    socket.on("tracking:join", async (payload, callback) => {
      const reply = typeof callback === "function" ? callback : () => {};

      try {
        const orderId = payload?.orderId;

        if (!mongoose.isValidObjectId(orderId)) {
          return reply({ success: false, message: "Invalid order ID." });
        }

        // Recheck account state before granting a room to an existing socket.
        const activeUser = await User.exists({ _id: socket.userId, isActive: { $ne: false } });
        if (!activeUser) {
          socket.disconnect(true);
          return reply({ success: false, message: "Your account is unavailable." });
        }

        const order = await Order.findById(orderId)
          .select("user deliveryPartnerId status");

        if (!order) {
          return reply({ success: false, message: "Order not found." });
        }

        const isCustomer = String(order.user) === socket.userId;
        const isAssignedPartner =
          order.deliveryPartnerId &&
          String(order.deliveryPartnerId) === socket.userId;

        if (!isCustomer && !isAssignedPartner) {
          return reply({
            success: false,
            message: "You are not authorized to track this order.",
          });
        }

        socket.join(`order:${order._id}`);

        reply({ success: true, message: "Tracking room joined." });
      } catch (error) {
        console.error("Tracking room join failed:", error.message);
        reply({ success: false, message: "Unable to join tracking room." });
      }
    });

    socket.on("disconnect", () => {
      console.log(`Tracking client disconnected: ${socket.id}`);
    });
  });

  httpServer.listen(env.PORT, () => {
    console.log(`🚀 Server running on http://localhost:${env.PORT}`);
    console.log("📍 Authenticated live tracking is ready");
  });
};

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
