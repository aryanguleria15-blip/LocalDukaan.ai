import { motion } from "framer-motion";
import { ShieldCheck, Timer, BadgePercent, Headset } from "lucide-react";
import Container from "@/components/common/Container";

const REASONS = [
  {
    icon: Timer,
    title: "10-minute delivery",
    description: "Local dark stores and shop partners mean your order is close by, not across town.",
    tone: "text-marigold bg-[color-mix(in_oklab,var(--marigold)_14%,transparent)]",
  },
  {
    icon: ShieldCheck,
    title: "Verified local stores",
    description: "Every shop is vetted for quality, hygiene and reliability before it goes live.",
    tone: "text-jade bg-[color-mix(in_oklab,var(--jade)_14%,transparent)]",
  },
  {
    icon: BadgePercent,
    title: "Fair, transparent pricing",
    description: "The same prices you'd pay walking in — no hidden markup on essentials.",
    tone: "text-violet bg-[color-mix(in_oklab,var(--violet)_14%,transparent)]",
  },
  {
    icon: Headset,
    title: "Real support, 24/7",
    description: "A human is always one tap away if your AI assistant can't sort it out.",
    tone: "text-destructive bg-destructive/10",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-background py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-jade">
            Why LocalDukaan
          </span>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground">
            Built around your neighbourhood
          </h2>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, description, tone }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group bg-card p-8 transition-colors duration-300 hover:bg-muted/60"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${tone}`}>
                <Icon size={22} />
              </div>
              <h3 className="mt-6 font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
