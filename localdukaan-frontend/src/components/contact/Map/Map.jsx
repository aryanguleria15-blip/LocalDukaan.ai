import { motion } from "framer-motion";
import {
  MapPin,
  Navigation,
  Car,
  Building2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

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

const Map = () => {
  return (
    <section className="relative overflow-hidden py-28">

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          {...fadeUp()}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            Visit Our Office
          </span>

          <h2 className="mt-6 font-display text-4xl font-medium lg:text-5xl">
            Find Us
            <span className="text-gradient-marigold"> Easily</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We'd love to meet you. Visit our office or reach out online
            anytime.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[380px_1fr]">

          {/* Left Card */}

          <motion.div
            {...fadeUp(.1)}
            className="rounded-[32px] border border-border bg-card/70 p-8 shadow-lifted backdrop-blur-sm"
          >

            <div className="space-y-8">

              <div className="flex gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[color-mix(in_oklab,var(--marigold)_14%,transparent)] text-marigold">
                  <Building2 size={26} />
                </div>

                <div>
                  <h3 className="font-display text-xl font-medium">
                    Head Office
                  </h3>

                  <p className="mt-2 text-muted-foreground">
                    Chandigarh, India
                  </p>
                </div>

              </div>

              <div className="flex gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--jade)_14%,transparent)] text-jade">
                  <MapPin size={20} />
                </div>

                <div>
                  <h4 className="font-semibold">
                    Address
                  </h4>

                  <p className="text-sm text-muted-foreground">
                    Chandigarh University,
                    Mohali, Punjab,
                    India
                  </p>
                </div>

              </div>

              <div className="flex gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] text-violet">
                  <Car size={20} />
                </div>

                <div>
                  <h4 className="font-semibold">
                    Parking
                  </h4>

                  <p className="text-sm text-muted-foreground">
                    Visitor parking available.
                  </p>
                </div>

              </div>

              <Button
                className="w-full rounded-xl bg-gradient-marigold text-white shadow-glow-marigold"
              >
                <Navigation className="mr-2 h-4 w-4" />
                Get Directions
              </Button>

            </div>

          </motion.div>

          {/* Google Map */}

          <motion.div
            {...fadeUp(.2)}
            className="overflow-hidden rounded-[32px] border border-border shadow-lifted"
          >

            <iframe
              title="LocalDukaan Office"
              src="https://www.google.com/maps?q=Chandigarh+University&output=embed"
              className="h-[500px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default Map;