import { motion } from "framer-motion";
import {
  Lightbulb,
  HeartHandshake,
  ShieldCheck,
  Users,
  Sparkles,
  Globe,
} from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We continuously build smarter AI-powered solutions that simplify local commerce.",
    tone: "bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] text-violet",
  },
  {
    icon: HeartHandshake,
    title: "Community First",
    description:
      "Helping neighbourhood businesses grow while strengthening local communities.",
    tone: "bg-[color-mix(in_oklab,var(--jade)_14%,transparent)] text-jade",
  },
  {
    icon: ShieldCheck,
    title: "Trust",
    description:
      "Verified sellers, secure payments and transparent experiences for everyone.",
    tone: "bg-[color-mix(in_oklab,var(--primary)_14%,transparent)] text-primary",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description:
      "Every decision starts with creating a better experience for our customers.",
    tone: "bg-[color-mix(in_oklab,var(--marigold)_14%,transparent)] text-marigold",
  },
  {
    icon: Sparkles,
    title: "Quality",
    description:
      "Beautiful products, seamless experiences and reliable technology at every step.",
    tone: "bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] text-violet",
  },
  {
    icon: Globe,
    title: "Sustainability",
    description:
      "Supporting local economies while building a smarter future for commerce.",
    tone: "bg-[color-mix(in_oklab,var(--jade)_14%,transparent)] text-jade",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: {
    duration: 0.6,
    delay,
    ease: [0.16, 1, 0.3, 1],
  },
});

const Values = () => {
  return (
    <section className="relative overflow-hidden py-28">

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          {...fadeUp()}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            Our Values
          </span>

          <h2 className="mt-6 font-display text-4xl font-medium lg:text-5xl">
            The Principles Behind
            <span className="text-gradient-marigold"> Everything We Build</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            These values guide every product, every decision and every
            partnership we create at LocalDukaan.ai.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {values.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                {...fadeUp(index * .08)}
                className="interactive-lift group rounded-3xl border border-border bg-card/70 p-8 backdrop-blur-sm shadow-soft transition-all duration-300 hover:shadow-lifted"
              >

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.tone}`}
                >
                  <Icon size={26} />
                </div>

                <h3 className="mt-6 font-display text-2xl font-medium">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-muted-foreground">
                  {item.description}
                </p>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
};

export default Values;