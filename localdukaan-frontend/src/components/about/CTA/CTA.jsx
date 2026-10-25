import { motion } from "framer-motion";
import { ArrowRight, Store, Users, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="relative overflow-hidden py-28">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color-mix(in_oklab,var(--marigold)_18%,transparent)] blur-3xl" />

        <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] blur-3xl" />

        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[color-mix(in_oklab,var(--jade)_14%,transparent)] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[40px] border border-border bg-gradient-ai px-8 py-16 text-center shadow-lifted lg:px-16 lg:py-20"
        >
          {/* Decorative circles */}
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full border border-white/10" />
          <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-white/10" />

          <div className="relative z-10">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-medium text-white backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-yellow-300" />
              Join the Local Commerce Revolution
            </div>

            <h2 className="mx-auto mt-8 max-w-4xl font-display text-4xl font-medium leading-tight text-white lg:text-6xl">
              Ready to Experience
              <br />
              Smarter Local Shopping?
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-white/85">
              Discover trusted neighbourhood stores, AI-powered recommendations,
              faster deliveries and a seamless shopping experience with
              LocalDukaan.ai.
            </p>

            <div className="mt-12 flex flex-wrap justify-center gap-5">

              <Button
                asChild
                size="lg"
                className="group rounded-xl bg-white px-8 py-6 text-base font-semibold text-slate-900 hover:bg-white/90"
              >
                <Link to="/stores">
                  <Store className="mr-2 h-5 w-5" />
                  Explore Stores
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-xl border-white/30 bg-white/10 px-8 py-6 text-base font-semibold text-white backdrop-blur-md hover:bg-white/20"
              >
                <Link to="/contact">
                  <Users className="mr-2 h-5 w-5" />
                  Become a Partner
                </Link>
              </Button>

            </div>

            {/* Bottom Stats */}

            <div className="mt-14 grid gap-6 border-t border-white/15 pt-10 md:grid-cols-3">

              <div>
                <h3 className="text-3xl font-bold text-white">500+</h3>
                <p className="mt-2 text-white/70">
                  Trusted Local Stores
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">50K+</h3>
                <p className="mt-2 text-white/70">
                  Happy Customers
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">24/7</h3>
                <p className="mt-2 text-white/70">
                  AI Assistance
                </p>
              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default CTA;