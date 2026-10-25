
import Razorpay from "razorpay";
import { env } from "../config/env.js";

let razorpayInstance;

export const getRazorpay = () => {
  if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
    const error = new Error(
      "Razorpay credentials are not configured."
    );
    error.status = 503;
    throw error;
  }

  if (!razorpayInstance) {
    razorpayInstance = new Razorpay({
      key_id: env.RAZORPAY_KEY_ID,
      key_secret: env.RAZORPAY_KEY_SECRET,
    });
  }

  return razorpayInstance;
};

export const getRazorpayKeyId = () => {
  if (!env.RAZORPAY_KEY_ID) {
    const error = new Error(
      "Razorpay Key ID is not configured."
    );
    error.status = 503;
    throw error;
  }

  // Key ID is public-facing; never return the secret.
  return env.RAZORPAY_KEY_ID;
};
