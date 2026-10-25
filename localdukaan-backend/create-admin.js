import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./src/models/User.js";

dotenv.config();

const ADMIN_NAME = "LocalDukaan Admin";
const ADMIN_EMAIL = "admin@localdukaan.ai";
const ADMIN_PHONE = "9999999999";
const ADMIN_PASSWORD = "Admin@123456";

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || process.env.MONGO_URI);

    const email = ADMIN_EMAIL.toLowerCase();

    let admin = await User.findOne({ email }).select("+password");

    if (admin) {
      admin.name = ADMIN_NAME;
      admin.phone = ADMIN_PHONE;
      admin.password = ADMIN_PASSWORD;
      admin.role = "admin";
      admin.isActive = true;

      await admin.save();
      console.log("Existing account updated to admin.");
    } else {
      admin = await User.create({
        name: ADMIN_NAME,
        email,
        phone: ADMIN_PHONE,
        password: ADMIN_PASSWORD,
        role: "admin",
        isActive: true,
      });

      console.log("Admin account created successfully.");
    }

    console.log("Admin Email:", ADMIN_EMAIL);
    console.log("Admin Password:", ADMIN_PASSWORD);
  } catch (error) {
    console.error("Admin setup failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createAdmin();