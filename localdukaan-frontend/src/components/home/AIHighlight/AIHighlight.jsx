import { motion } from "framer-motion";
import { Sparkles, Zap, Target, Bot, ShoppingBasket } from "lucide-react";
import Container from "@/components/common/Container";

const FEATURES = [
  {
    icon: Target,
    title: "Personalised picks",
    description: "Recommendations that learn your habits — not generic bestseller lists.",
  },
  {
    icon: Zap,
    title: "One-tap reordering",
    description: "\"Buy milk & bread again\" — the assistant handles the rest.",
  },
  {
    icon: Sparkles,
    title: "Smart store matching",
    description: "Finds the nearest store with everything on your list in stock.",
  },
];

const AIHighlight = () => {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white">
      <div className="pointer-events-none absolute left-1/4 top-0 h-96 w-96 -translate-y-1/2 rounded-full bg-violet/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 translate-y-1/2 rounded-full bg-jade/20 blur-3xl" />

      <Container className="relative grid items-center gap-16 lg:grid-cols-2">
        {/* Left — copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
            <Bot className="h-4 w-4 text-violet-light" />
            Meet your shopping assistant
          </div>

          <h2 className="mt-6 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
            Shopping that <span className="text-gradient-ai italic">thinks ahead.</span>
          </h2>

          <p className="mt-5 max-w-md text-white/70">
            LocalDukaan's AI learns what you buy, when you buy it, and which
            local stores have it — so your next order is one tap away.
          </p>

          <div className="mt-10 space-y-6">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <Icon className="h-5 w-5 text-violet-light" />
                </div>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-white/60">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — chat mockup */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lifted backdrop-blur-xl"
        >
          <div className="flex items-center gap-2 border-b border-white/10 pb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-ai">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold">LocalDukaan AI</p>
              <p className="text-xs text-white/50">Always online</p>
            </div>
          </div>

          <div className="mt-4 space-y-3 text-sm">
            <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-tr-sm bg-white/10 px-4 py-2.5">
              Order milk and bread for tomorrow morning
            </div>

            <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-gradient-ai px-4 py-2.5">
              Found both at <span className="font-semibold">Fresh Mart</span>, 1.2 km away — arriving by 8:00 AM. Add anything else?
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-jade/20 text-jade-light">
                <ShoppingBasket className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold">Fresh Milk + Brown Bread</p>
                <p className="text-xs text-white/50">Fresh Mart · 10 mins</p>
              </div>
              <span className="text-xs font-semibold text-jade-light">₹105</span>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default AIHighlight;
