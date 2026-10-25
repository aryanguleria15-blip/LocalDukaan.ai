import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Mail, Lock, Eye, EyeOff, LogIn, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

import AuthLayout from "@/components/common/AuthLayout";
import FormField from "@/components/common/FormField";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const ROLE_REDIRECTS = {
  admin: "/admin",
  seller: "/seller",
  delivery: "/delivery/dashboard",
  user: "/",
};

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors },
  } = useForm({ defaultValues: { email: "", password: "" } });

  const onSubmit = async (data) => {
    const result = loginSchema.safeParse(data);
    if (!result.success) {
      result.error.issues.forEach((issue) => setError(issue.path[0], { message: issue.message }));
      return;
    }

    setSubmitting(true);
    const { success, user, message } = await login(data.email, data.password);
    setSubmitting(false);

    if (!success) {
      toast.error(message);
      return;
    }

    toast.success(`Welcome back, ${user.name.split(" ")[0]}! 👋`);
    const from = location.state?.from?.pathname;
    navigate(from || ROLE_REDIRECTS[user.role] || "/", { replace: true });
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue to LocalDukaan.ai">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <FormField
          id="email"
          label="Email address"
          type="email"
          icon={Mail}
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email")}
        />

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-foreground">
              Password
            </label>
            <Link to="/forgot-password" className="text-sm font-medium text-primary hover:underline">
              Forgot password?
            </Link>
          </div>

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

        <Button
          type="submit"
          id="login-submit-btn"
          disabled={submitting}
          size="lg"
          className="w-full rounded-xl py-6 text-base font-semibold"
        >
          <LogIn size={18} />
          {submitting ? "Signing in..." : "Sign In"}
        </Button>
      </form>

      {/* Demo quick-login hints */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 rounded-2xl border border-border bg-muted/50 p-4"
      >
        <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-muted-foreground">
          <Sparkles size={12} className="text-violet" />
          Quick Demo Login
        </p>
        <div className="space-y-1.5">
          {[
            { role: "User", email: "user@demo.com", emoji: "🛍️" },
            { role: "Seller", email: "seller@demo.com", emoji: "🏪" },
            { role: "Admin", email: "admin@demo.com", emoji: "⚡" },
          ].map(({ role, email, emoji }) => (
            <button
              key={role}
              type="button"
              onClick={() => {
                setValue("email", email, { shouldValidate: true });
                setValue("password", "Password@123", { shouldValidate: true });
              }}
              className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs text-muted-foreground transition-colors hover:bg-card hover:text-foreground group"
            >
              <span className="flex items-center gap-2">
                <span>{emoji}</span>
                <span className="font-semibold text-foreground">{role}:</span>
                <span>{email}</span>
              </span>
              <span className="text-[10px] text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">Auto-fill &rarr;</span>
            </button>
          ))}
        </div>
      </motion.div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don't have an account?{" "}
        <Link to="/register" className="font-semibold text-primary hover:underline">
          Create one
        </Link>
      </p>
    </AuthLayout>
  );
};

export default Login;
