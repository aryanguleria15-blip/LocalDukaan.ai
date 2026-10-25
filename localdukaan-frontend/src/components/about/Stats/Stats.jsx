import { motion } from "framer-motion";
import {
  Store,
  Users,
  Package,
  Star,
} from "lucide-react";

const stats = [
  {
    number: "500+",
    label: "Partner Stores",
    icon: Store,
    tone: "bg-[color-mix(in_oklab,var(--jade)_14%,transparent)] text-jade",
  },
  {
    number: "50K+",
    label: "Happy Customers",
    icon: Users,
    tone: "bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] text-violet",
  },
  {
    number: "10K+",
    label: "Products Listed",
    icon: Package,
    tone: "bg-[color-mix(in_oklab,var(--marigold)_14%,transparent)] text-marigold",
  },
  {
    number: "99%",
    label: "Customer Satisfaction",
    icon: Star,
    tone: "bg-[color-mix(in_oklab,var(--primary)_14%,transparent)] text-primary",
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

const Stats = () => {
  return (
    <section className="relative overflow-hidden py-28">

      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[color-mix(in_oklab,var(--marigold)_16%,transparent)] blur-3xl" />

      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        <motion.div
          {...fadeUp()}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            Our Impact
          </span>

          <h2 className="mt-6 font-display text-4xl font-medium lg:text-5xl">
            Numbers That
            <span className="text-gradient-marigold"> Matter</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Every milestone reflects our commitment to empowering local
            businesses and delivering exceptional shopping experiences.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

          {stats.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.label}
                {...fadeUp(index * 0.1)}
                className="interactive-lift group relative overflow-hidden rounded-3xl border border-border bg-card/70 p-7 backdrop-blur-sm shadow-soft transition-all duration-300 hover:shadow-lifted"
              >

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.tone}`}
                >
                  <Icon size={26} />
                </div>

                <h3 className="mt-8 font-display text-5xl font-medium tracking-tight text-foreground">
                  {item.number}
                </h3>

                <p className="mt-2 text-sm font-medium text-muted-foreground">
                  {item.label}
                </p>

                <div className="absolute -right-5 -bottom-6 text-8xl font-bold text-border/30 transition-transform duration-500 group-hover:scale-110">
                  {index + 1}
                </div>

              </motion.div>

            );

          })}

        </div>

      </div>

    </section>
  );
};

export default Stats;