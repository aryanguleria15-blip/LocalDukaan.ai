import { motion } from "framer-motion";
import {
  Bot,
  Store,
  Truck,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Bot,
    title: "AI Powered",
    description:
      "Smart recommendations and personalised shopping experiences.",
    tone: "bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] text-violet",
  },
  {
    icon: Store,
    title: "Local Businesses",
    description:
      "Helping neighbourhood stores grow through digital commerce.",
    tone: "bg-[color-mix(in_oklab,var(--jade)_16%,transparent)] text-jade",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Quick deliveries from nearby trusted stores.",
    tone: "bg-[color-mix(in_oklab,var(--marigold)_16%,transparent)] text-marigold",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Platform",
    description:
      "Secure shopping with verified sellers and safe payments.",
    tone: "bg-[color-mix(in_oklab,var(--destructive)_14%,transparent)] text-destructive",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: {
    duration: 0.6,
    delay,
    ease: [0.16, 1, 0.3, 1],
  },
});

const Story = () => {
  return (
    <section className="relative py-24">

      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div {...fadeUp()}>

            <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              Our Story
            </span>

            <h2 className="mt-6 font-display text-4xl font-medium leading-tight text-foreground lg:text-5xl">
              Building the Future of
              <span className="text-gradient-marigold">
                {" "}Local Commerce
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              LocalDukaan.ai was created with a simple vision —
              empower neighbourhood businesses through technology.
              We bridge the gap between customers and trusted local
              stores using AI-powered recommendations, intelligent
              search and seamless ordering.
            </p>

            <p className="mt-5 text-muted-foreground leading-8">
              Our goal is to help every local shop compete digitally,
              increase visibility, and deliver better customer
              experiences while supporting stronger local communities.
            </p>

            <Button
              className="mt-8 group rounded-xl bg-gradient-marigold shadow-glow-marigold"
            >
              Learn More
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            {...fadeUp(.15)}
            className="grid gap-5 sm:grid-cols-2"
          >

            {features.map((item) => {

              const Icon = item.icon;

              return (

                <Card
                  key={item.title}
                  className="interactive-lift border-border shadow-soft"
                >

                  <CardContent className="p-6">

                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.tone}`}
                    >
                      <Icon size={22} />
                    </div>

                    <h3 className="mt-5 font-display text-xl font-medium">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>

                  </CardContent>

                </Card>

              );

            })}

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Story;