import { motion } from "framer-motion";
import { ArrowRight, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

import HeroStats from "./HeroStats";
import HeroIllustration from "./HeroIllustration";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: {
    duration: 0.6,
    delay,
    ease: [0.16, 1, 0.3, 1],
  },
});

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-background bg-gradient-warm-surface">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[color-mix(in_oklab,var(--marigold)_35%,transparent)] blur-3xl" />

      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[color-mix(in_oklab,var(--violet)_30%,transparent)] blur-3xl" />

      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[color-mix(in_oklab,var(--jade)_25%,transparent)] blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-20 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-40">

        {/* Left */}

        <div className="max-w-xl">

          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 py-1.5 pl-2 pr-4 text-sm font-medium text-foreground shadow-soft backdrop-blur-sm"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-ai text-white">
              <Building2 className="h-3 w-3" />
            </span>

            About LocalDukaan.ai
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-6 font-display text-5xl leading-[1.05] font-medium tracking-tight text-foreground sm:text-6xl"
          >
            Empowering
            <br />

            <span className="text-gradient-marigold italic">
              Local Businesses
            </span>

            <br />

            with AI Innovation.
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-6 text-lg leading-relaxed text-muted-foreground"
          >
            LocalDukaan.ai is building the future of hyperlocal commerce by
            connecting neighbourhood stores with customers through AI-powered
            recommendations, smart discovery and lightning-fast deliveries.
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button
              asChild
              size="lg"
              className="group h-auto rounded-xl bg-gradient-marigold px-8 py-3.5 text-base font-semibold text-white shadow-glow-marigold transition-all duration-300 hover:-translate-y-1 hover:shadow-lifted"
            >
              <Link to="/stores">
                Explore Stores

                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-auto rounded-xl border-border bg-card/60 px-8 py-3.5 text-base font-semibold backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-card"
            >
              <Link to="/contact">
                Contact Us
              </Link>
            </Button>
          </motion.div>

          <motion.div {...fadeUp(0.32)}>
            <HeroStats />
          </motion.div>

        </div>

        {/* Right */}

        <HeroIllustration />

      </div>
    </section>
  );
};

export default Hero;