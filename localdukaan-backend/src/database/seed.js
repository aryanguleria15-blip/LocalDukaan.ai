import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";

const demoUsers = [
  {
    name: "Admin Officer",
    email: "admin@demo.com",
    phone: "9876543210",
    password: "Password@123",
    role: "admin",
  },
  {
    name: "Ramesh Sharma",
    email: "seller@demo.com",
    phone: "9876543211",
    password: "Password@123",
    role: "seller",
    storeName: "Sharma Kirana & General Store",
    storeDescription: "Fresh daily essentials, dairy, spices, and household goods at honest local prices.",
    storeCategory: "Grocery & Dairy",
    isApproved: true,
  },
  {
    name: "Pooja Verma",
    email: "pending.seller@demo.com",
    phone: "9876543212",
    password: "Password@123",
    role: "seller",
    storeName: "Verma Organic Bakery",
    storeDescription: "Artisanal breads, wholesome cookies, and handcrafted sweets baked fresh every morning.",
    storeCategory: "Bakery & Sweets",
    isApproved: false,
  },
  {
    name: "Aarav Patel",
    email: "user@demo.com",
    phone: "9876543213",
    password: "Password@123",
    role: "user",
  },
];

const seed = async () => {
  try {
    await connectDB();
    console.log("Seeding demo users...");

    for (const userData of demoUsers) {
      const existing = await User.findOne({ email: userData.email });
      if (!existing) {
        await User.create(userData);
        console.log(` Created ${userData.role}: ${userData.email}`);
      } else {
        console.log(` Already exists: ${userData.email}`);
      }
    }

    console.log(" Seeding completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
};

seed();
