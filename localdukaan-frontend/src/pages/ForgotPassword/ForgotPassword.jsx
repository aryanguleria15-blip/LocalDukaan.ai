import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { motion } from "framer-motion";
import { Mail, Send, MailCheck, ArrowLeft } from "lucide-react";

import AuthLayout from "@/components/common/AuthLayout";
import FormField from "@/components/common/FormField";
import { Button } from "@/components/ui/button";
import api, { apiMessage } from "@/services/api";

const forgotPasswordSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
});

const ForgotPassword = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({ defaultValues: { email: "" } });

  const onSubmit = async (data) => {
    const result = forgotPasswordSchema.safeParse(data);
    if (!result.success) {
      result.error.issues.forEach((issue) => setError(issue.path[0], { message: issue.message }));
      return;
    }

    setSubmitting(true);
    try {
      await api.post("/auth/forgot-password", { email: data.email });
      setSubmittedEmail(data.email);
      setSubmitted(true);
    } catch (error) {
      setError("root", { message: apiMessage(error, "Unable to submit your request. Please try again.") });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title={submitted ? "Request received" : "Forgot your password?"}
      subtitle={submitted ? "Your password-reset request has been received." : "Enter your email to request password-reset instructions."}
    >
      {submitted ? (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-jade/15 text-jade"><MailCheck size={26} /></div>
          <p className="mt-4 text-sm text-muted-foreground">
            If an account exists for <span className="font-semibold text-foreground">{submittedEmail}</span>, the request was accepted. Email delivery and password-reset completion are not configured in this environment yet.
          </p>
          <Button asChild className="mt-6 w-full rounded-xl py-5 cursor-pointer"><Link to="/login"><ArrowLeft size={16} />Back to Sign In</Link></Button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <FormField id="email" label="Email address" type="email" icon={Mail} placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
          {errors.root?.message && <p role="alert" className="text-sm font-medium text-destructive">{errors.root.message}</p>}
          <Button type="submit" disabled={submitting} size="lg" className="w-full rounded-xl py-6 text-base font-semibold"><Send size={17} />{submitting ? "Submitting..." : "Request Reset Instructions"}</Button>
        </form>
      )}
      {!submitted && <p className="mt-8 text-center text-sm text-muted-foreground">Remembered your password? <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link></p>}
    </AuthLayout>
  );
};

export default ForgotPassword;
