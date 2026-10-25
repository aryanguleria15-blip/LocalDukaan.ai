import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import toast from "react-hot-toast";
import Container from "@/components/common/Container";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    toast.success("You're subscribed! Watch your inbox for local deals.");
    setEmail("");
  };

  return (
    <section className="bg-background pb-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="bg-grain relative overflow-hidden rounded-[2.5rem] bg-gradient-marigold px-8 py-16 text-center sm:px-16"
        >
          <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-ink/10 blur-3xl" />

          <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
            <Mail className="h-6 w-6 text-white" />
          </div>

          <h2 className="relative mt-6 font-display text-3xl font-medium text-white sm:text-4xl">
            Get the best local deals first
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-white/85">
            Weekly offers from stores near you, plus early access to new
            AI features. No spam, unsubscribe anytime.
          </p>

          <form
            onSubmit={handleSubmit}
            className="relative mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 outline-none backdrop-blur-sm transition-all focus:border-white/50 focus:bg-white/15"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-ink px-6 py-3 font-semibold text-white shadow-lifted transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink/90"
            >
              Subscribe
              <Send size={16} />
            </button>
          </form>
        </motion.div>
      </Container>
    </section>
  );
};

export default Newsletter;
