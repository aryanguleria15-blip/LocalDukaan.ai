import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { User, Mail, Lock, Phone, Eye, EyeOff, UserPlus, Store } from "lucide-react";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

import AuthLayout from "@/components/common/AuthLayout";
import FormField from "@/components/common/FormField";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const registerSchema = z
  .object({
    name: z.string().min(2, "Enter your full name"),
    email: z.string().min(1, "Email is required").email("Enter a valid email address"),
    phone: z
      .string()
      .min(10, "Enter a valid 10-digit phone number")
      .max(10, "Enter a valid 10-digit phone number")
      .regex(/^\d+$/, "Phone number must contain digits only"),
    role: z.enum(["user", "seller"]),
    storeName: z.string().optional(),
    storeDescription: z.string().optional(),
    storeCategory: z.string().optional(),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.role !== "seller" || (data.storeName && data.storeName.trim().length >= 2), {
    message: "Store name is required for sellers",
    path: ["storeName"],
  });

const STORE_CATEGORIES = [
  "Grocery",
  "Food",
  "Pharmacy",
  "Electronics",
  "Other",
];

const Register = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { register: authRegister } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [role, setRole] = useState(() => (searchParams.get("role") === "seller" ? "seller" : "user"));

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    defaultValues: { name: "", email: "", phone: "", role: "user", storeName: "", storeDescription: "", storeCategory: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async (data) => {
    const result = registerSchema.safeParse({ ...data, role });
    if (!result.success) {
      result.error.issues.forEach((issue) => setError(issue.path[0], { message: issue.message }));
      return;
    }
    setSubmitting(true);
    const payload = { name: data.name, email: data.email, phone: data.phone, password: data.password, role };
    if (role === "seller") {
      payload.storeName = data.storeName;
      payload.storeDescription = data.storeDescription;
      payload.storeCategory = data.storeCategory;
    }
    const { success, message } = await authRegister(payload);
    setSubmitting(false);

    if (!success) {
      toast.error(message);
      return;
    }

    if (role === "seller") {
      toast.success("🏪 Seller account created! Pending admin approval.");
      navigate("/seller");
    } else {
      toast.success("🎉 Your account is ready!");
      navigate("/");
    }
  };

  return (
    <AuthLayout title="Create your account" subtitle="Join LocalDukaan.ai and shop local, smarter.">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">

        {/* Role Selector */}
        <div>
          <label className="mb-2 block text-sm font-medium text-foreground">I want to join as</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: "user", label: "Shopper", emoji: "🛍️", desc: "Buy from local stores" },
              { value: "seller", label: "Seller", emoji: "🏪", desc: "Sell on LocalDukaan" },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                id={`role-${opt.value}`}
                onClick={() => setRole(opt.value)}
                className={`flex flex-col items-center gap-1.5 rounded-2xl border-2 p-4 text-center transition-all duration-200 ${
                  role === opt.value
                    ? "border-primary bg-primary/5 shadow-glow-marigold"
                    : "border-border hover:border-primary/40 hover:bg-muted/60"
                }`}
              >
                <span className="text-2xl">{opt.emoji}</span>
                <span className="text-sm font-semibold text-foreground">{opt.label}</span>
                <span className="text-xs text-muted-foreground">{opt.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <FormField
          id="name"
          label="Full name"
          icon={User}
          placeholder="Aditya Sharma"
          error={errors.name?.message}
          {...register("name")}
        />

        <FormField
          id="email"
          label="Email address"
          type="email"
          icon={Mail}
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email")}
        />

        <FormField
          id="phone"
          label="Phone number"
          type="tel"
          icon={Phone}
          placeholder="9876543210"
          error={errors.phone?.message}
          {...register("phone")}
        />

        {/* Seller-specific fields */}
        <AnimatePresence>
          {role === "seller" && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="space-y-4 rounded-2xl border border-primary/20 bg-primary/5 p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold text-primary">
                  <Store size={13} /> Store Details
                </p>

                <FormField
                  id="storeName"
                  label="Store name"
                  icon={Store}
                  placeholder="e.g. Sharma Kirana Store"
                  error={errors.storeName?.message}
                  {...register("storeName")}
                />

                <div>
                  <label htmlFor="storeCategory" className="mb-1.5 block text-sm font-medium text-foreground">
                    Category
                  </label>
                  <select
                    id="storeCategory"
                    className="w-full rounded-xl border border-border bg-card py-3 pl-4 pr-4 text-sm text-foreground outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/15"
                    {...register("storeCategory")}
                  >
                    <option value="">Select a category</option>
                    {STORE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="storeDescription" className="mb-1.5 block text-sm font-medium text-foreground">
                    Description <span className="text-muted-foreground">(optional)</span>
                  </label>
                  <textarea
                    id="storeDescription"
                    rows={2}
                    placeholder="Briefly describe your store..."
                    className="w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/15"
                    {...register("storeDescription")}
                  />
                </div>

                <p className="text-xs text-muted-foreground">
                  ℹ️ Your seller account will need admin approval before going live.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Password */}
        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-foreground">
            Password
          </label>
          <div className="relative">
            <Lock size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              aria-invalid={Boolean(errors.password)}
              className="w-full rounded-xl border border-border bg-card py-3 pl-11 pr-11 text-foreground outline-none transition-all duration-300 placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/15"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-primary"
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          {errors.password?.message && (
            <p className="mt-1.5 text-xs font-medium text-destructive">{errors.password.message}</p>
          )}
        </div>

        <FormField
          id="confirmPassword"
          label="Confirm password"
          type={showPassword ? "text" : "password"}
          icon={Lock}
          placeholder="••••••••"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <Button
          type="submit"
          id="register-submit-btn"
          disabled={submitting}
          size="lg"
          className="w-full rounded-xl py-6 text-base font-semibold"
        >
          <UserPlus size={18} />
          {submitting ? "Creating account..." : "Create Account"}
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Register;
