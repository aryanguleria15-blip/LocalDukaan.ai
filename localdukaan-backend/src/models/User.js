import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const addressSchema = new mongoose.Schema({
  label: { type: String, required: true, trim: true }, name: { type: String, required: true, trim: true }, phone: { type: String, required: true, trim: true },
  line1: { type: String, required: true, trim: true }, line2: { type: String, trim: true }, city: { type: String, required: true, trim: true },
  state: { type: String, required: true, trim: true }, pincode: { type: String, required: true, trim: true }, isDefault: { type: Boolean, default: false },
}, { _id: true });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true },
  password: { type: String, required: true, minlength: 6, select: false },
  role: {
    type: String,
    enum: ["user", "seller", "admin", "delivery"],
    default: "user",
  },
  // Administrators can deactivate an account without deleting its history.
  // Middleware checks this field on every authenticated request.
  isActive: { type: Boolean, default: true, index: true },
  // A short-lived, internal lease used while an admin changes an order's
  // delivery assignment or deactivates a partner. It is deliberately hidden
  // from normal queries and API responses.
  deliveryAssignmentLockToken: { type: String, default: null, select: false },
  deliveryAssignmentLockExpiresAt: { type: Date, default: null, select: false },
  addresses: [addressSchema],
  // Seller-specific
  storeName: { type: String, trim: true },
  storeDescription: { type: String, trim: true },
  storeCategory: { type: String, trim: true },
  isApproved: { type: Boolean, default: false }, // admin approves sellers
}, { timestamps: true });

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});
userSchema.methods.comparePassword = function comparePassword(password) { return bcrypt.compare(password, this.password); };
userSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    phone: this.phone,
    role: this.role,
    isActive: this.isActive,
    addresses: this.addresses,
    storeName: this.storeName,
    storeDescription: this.storeDescription,
    storeCategory: this.storeCategory,
    isApproved: this.isApproved,
    createdAt: this.createdAt,
  };
};
export default mongoose.model("User", userSchema);
