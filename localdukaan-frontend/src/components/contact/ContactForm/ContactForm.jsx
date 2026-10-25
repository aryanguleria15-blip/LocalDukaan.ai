import { useState } from "react";
import { motion } from "framer-motion";
import { Send, User, Mail, Phone, MessageSquare, CheckCircle, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: {
    duration: 0.6,
    delay,
    ease: [0.16, 1, 0.3, 1],
  },
});

const inputClass =
  "w-full rounded-2xl border border-border bg-background/70 px-12 py-4 text-sm outline-none transition-all duration-300 placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10";

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Message sent! Our support team will get back to you shortly.");
  };

  return (
    <section id="contact-form" className="relative overflow-hidden py-28">

      {/* Background Glow */}
      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-[color-mix(in_oklab,var(--violet)_12%,transparent)] blur-3xl" />
      <div className="absolute right-0 bottom-10 h-80 w-80 rounded-full bg-[color-mix(in_oklab,var(--marigold)_14%,transparent)] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">

        {/* Left Content */}
        <motion.div {...fadeUp()}>
          <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            Send us a Message
          </span>

          <h2 className="mt-6 font-display text-4xl font-medium leading-tight lg:text-5xl">
            We'd Love to
            <span className="text-gradient-marigold"> Hear From You</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Whether you need technical support, have a business enquiry,
            or simply want to say hello, fill out the form and our team
            will get back to you as soon as possible.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--jade)_16%,transparent)] text-jade">
                <Send size={22} />
              </div>

              <div>
                <h4 className="font-semibold">Fast Response</h4>
                <p className="text-sm text-muted-foreground">
                  Most enquiries are answered within 30 minutes.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] text-violet">
                <MessageSquare size={22} />
              </div>

              <div>
                <h4 className="font-semibold">Dedicated Support</h4>
                <p className="text-sm text-muted-foreground">
                  Friendly support for customers and business partners.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          {...fadeUp(0.15)}
          className="rounded-[32px] border border-border bg-card/70 p-8 shadow-lifted backdrop-blur-sm"
        >
          {submitted ? (
            <div className="flex min-h-[380px] flex-col items-center justify-center text-center p-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 mb-4">
                <CheckCircle size={36} />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">Message Sent!</h3>
              <p className="mt-2 text-muted-foreground max-w-sm">
                Thank you for contacting us, {formData.name}. Our support team will reply to <span className="font-semibold text-foreground">{formData.email}</span> within 30 minutes.
              </p>
              <Button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
                }}
                className="mt-6 rounded-xl bg-gradient-marigold px-6 py-2.5 font-semibold text-white shadow-glow-marigold"
              >
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="relative">
                  <User
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={18}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    className={inputClass}
                  />
                </div>

                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={18}
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="relative">
                  <Phone
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={18}
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    className={inputClass}
                  />
                </div>

                <div className="relative">
                  <MessageSquare
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={18}
                  />
                  <input
                    type="text"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                    className={inputClass}
                  />
                </div>
              </div>

              <textarea
                rows={6}
                required
                placeholder="Write your message... *"
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                className="w-full rounded-2xl border border-border bg-background/70 p-5 text-sm outline-none transition-all duration-300 placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10"
              />

              <Button
                type="submit"
                disabled={submitting}
                className="group h-auto w-full cursor-pointer rounded-2xl bg-gradient-marigold py-4 text-base font-semibold text-white shadow-glow-marigold transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted disabled:opacity-60"
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" /> Sending...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Send Message
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                )}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ContactForm;