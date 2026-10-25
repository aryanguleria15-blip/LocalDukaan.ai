import { motion } from "framer-motion";
import {
  Target,
  Eye,
  Sparkles,
  HeartHandshake,
  Cpu,
  Globe,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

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

const values = [
  {
    icon: HeartHandshake,
    title: "Community First",
    color:
      "bg-[color-mix(in_oklab,var(--jade)_14%,transparent)] text-jade",
  },
  {
    icon: Cpu,
    title: "AI Innovation",
    color:
      "bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] text-violet",
  },
  {
    icon: Globe,
    title: "Sustainable Growth",
    color:
      "bg-[color-mix(in_oklab,var(--marigold)_14%,transparent)] text-marigold",
  },
];

const MissionVision = () => {
  return (
    <section className="relative overflow-hidden py-24">

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">

        <motion.div
          {...fadeUp()}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            Mission & Vision
          </span>

          <h2 className="mt-6 font-display text-4xl font-medium text-foreground lg:text-5xl">
            Driving the Future of
            <span className="text-gradient-marigold">
              {" "}Hyperlocal Commerce
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Every feature we build is focused on helping local businesses
            grow while providing customers with a faster, smarter and
            more enjoyable shopping experience.
          </p>
        </motion.div>

        {/* Mission & Vision Cards */}

        <div className="grid gap-8 lg:grid-cols-2">

          {/* Mission */}

          <motion.div {...fadeUp(.1)}>
            <Card className="interactive-lift h-full border-border shadow-lifted">

              <CardContent className="p-8">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-marigold text-white">
                  <Target size={30} />
                </div>

                <h3 className="mt-6 font-display text-3xl font-medium">
                  Our Mission
                </h3>

                <p className="mt-5 leading-8 text-muted-foreground">
                  To empower neighbourhood businesses with AI-powered
                  technology that enables them to compete digitally,
                  reach more customers and deliver exceptional shopping
                  experiences without complexity.
                </p>

              </CardContent>

            </Card>
          </motion.div>

          {/* Vision */}

          <motion.div {...fadeUp(.2)}>
            <Card className="interactive-lift h-full border-border shadow-lifted">

              <CardContent className="p-8">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-ai text-white">
                  <Eye size={30} />
                </div>

                <h3 className="mt-6 font-display text-3xl font-medium">
                  Our Vision
                </h3>

                <p className="mt-5 leading-8 text-muted-foreground">
                  To become the world's most trusted AI-powered hyperlocal
                  marketplace where every community can discover, support
                  and shop from nearby businesses effortlessly.
                </p>

              </CardContent>

            </Card>
          </motion.div>

        </div>

        {/* Core Values */}

        <motion.div
          {...fadeUp(.3)}
          className="mt-14 rounded-3xl border border-border bg-card/60 p-8 backdrop-blur-sm shadow-soft"
        >

          <div className="flex items-center gap-3">

            <Sparkles className="text-marigold" />

            <h3 className="font-display text-2xl font-medium">
              Our Core Values
            </h3>

          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">

            {values.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.title}
                  className="interactive-lift rounded-2xl border border-border bg-background p-6 text-center"
                >

                  <div
                    className={`mx-auto flex h-14 w-14 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon size={24} />
                  </div>

                  <h4 className="mt-5 font-display text-xl font-medium">
                    {item.title}
                  </h4>

                </div>

              );

            })}

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default MissionVision;