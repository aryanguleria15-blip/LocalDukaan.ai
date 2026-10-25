import { motion } from "framer-motion";
import {
  Lightbulb,
  Code2,
  Rocket,
  Globe2,
} from "lucide-react";

const timeline = [
  {
    year: "2024",
    title: "The Idea",
    description:
      "LocalDukaan.ai started with a vision to help neighbourhood stores embrace digital commerce and compete with large online marketplaces.",
    icon: Lightbulb,
    tone: "bg-[color-mix(in_oklab,var(--marigold)_14%,transparent)] text-marigold",
  },
  {
    year: "2025",
    title: "Platform Development",
    description:
      "We designed an AI-powered marketplace focused on intelligent search, personalised recommendations and a seamless shopping experience.",
    icon: Code2,
    tone: "bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] text-violet",
  },
  {
    year: "2026",
    title: "Growing Community",
    description:
      "Partnering with local businesses to create a trusted ecosystem where customers can discover and support nearby stores.",
    icon: Rocket,
    tone: "bg-[color-mix(in_oklab,var(--jade)_16%,transparent)] text-jade",
  },
  {
    year: "Future",
    title: "Our Vision",
    description:
      "Expand across cities with AI-driven commerce, smart logistics and stronger connections between communities and local businesses.",
    icon: Globe2,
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

const Timeline = () => {
  return (
    <section className="relative overflow-hidden py-28">

      <div className="mx-auto max-w-6xl px-6">

        <motion.div
          {...fadeUp()}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            Our Journey
          </span>

          <h2 className="mt-6 font-display text-4xl font-medium lg:text-5xl">
            From an Idea to
            <span className="text-gradient-marigold">
              {" "}AI Innovation
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Every milestone represents our commitment to building a smarter,
            faster and more connected local shopping ecosystem.
          </p>
        </motion.div>

        <div className="relative">

          {/* Vertical Line */}

          <div className="absolute left-6 top-0 h-full w-1 rounded-full bg-border lg:left-1/2 lg:-translate-x-1/2" />

          <div className="space-y-14">

            {timeline.map((item, index) => {

              const Icon = item.icon;
              const reverse = index % 2 !== 0;

              return (

                <motion.div
                  key={item.title}
                  {...fadeUp(index * .1)}
                  className={`grid items-center gap-10 lg:grid-cols-2 ${
                    reverse ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >

                  <div>

                    <div className="interactive-lift rounded-3xl border border-border bg-card/70 p-8 shadow-soft backdrop-blur-sm">

                      <span className="text-sm font-semibold text-primary">
                        {item.year}
                      </span>

                      <h3 className="mt-3 font-display text-3xl font-medium">
                        {item.title}
                      </h3>

                      <p className="mt-5 leading-8 text-muted-foreground">
                        {item.description}
                      </p>

                    </div>

                  </div>

                  <div className="relative flex justify-center">

                    <motion.div
                      animate={{
                        y: [0, -10, 0],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-full shadow-lifted ${item.tone}`}
                    >
                      <Icon size={34} />
                    </motion.div>

                  </div>

                </motion.div>

              );

            })}

          </div>

        </div>

      </div>

    </section>
  );
};

export default Timeline;