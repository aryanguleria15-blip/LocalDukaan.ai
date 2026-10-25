import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Store, Sparkles, ShieldCheck, Truck } from "lucide-react";

const PERKS = [
  { icon: Sparkles, text: "AI-powered recommendations near you" },
  { icon: Truck, text: "Live order tracking, every time" },
  { icon: ShieldCheck, text: "Secure, verified local stores" },
];

/**
 * @param {{ title: string, subtitle: string, children: React.ReactNode }} props
 */
const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <section className="grid min-h-[calc(100vh-5rem)] lg:grid-cols-2">
      {/* Branding panel */}
      <div className="relative hidden overflow-hidden bg-ink lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-marigold/25 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-violet/25 blur-3xl" />

        <Link to="/" className="relative z-10 flex items-center gap-2.5 text-2xl font-medium text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-marigold shadow-glow-marigold">
            <Store size={20} />
          </div>
          <span className="font-display">
            Local<span className="text-gradient-marigold">Dukaan</span>.ai
          </span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10"
        >
          <h2 className="font-display text-4xl font-medium leading-tight text-white">
            Your neighborhood,
            <br />
            now <span className="text-gradient-ai italic">one tap</span> away.
          </h2>

          <ul className="mt-8 space-y-4">
            {PERKS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-white/75">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 backdrop-blur">
                  <Icon size={17} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </motion.div>

        <p className="relative z-10 text-sm text-white/40">
          © {new Date().getFullYear()} LocalDukaan.ai
        </p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center bg-background px-6 py-12 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          <Link
            to="/"
            className="mb-8 flex items-center gap-2 text-xl font-medium text-foreground lg:hidden"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-marigold text-white shadow-glow-marigold">
              <Store size={18} />
            </div>
            <span className="font-display">
              Local<span className="text-gradient-marigold">Dukaan</span>.ai
            </span>
          </Link>

          <h1 className="font-display text-3xl font-medium text-foreground">{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>

          <div className="mt-8">{children}</div>
        </motion.div>
      </div>
    </section>
  );
};

export default AuthLayout;
