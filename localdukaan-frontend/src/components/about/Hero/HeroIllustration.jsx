import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Building2,
  Users,
  Truck,
  Sparkles,
  ShieldCheck,
  MapPin,
} from "lucide-react";

const highlights = [
  {
    title: "500+ Partner Stores",
    subtitle: "Trusted Local Businesses",
    icon: Building2,
    tone: "bg-[color-mix(in_oklab,var(--jade)_16%,transparent)] text-jade",
  },
  {
    title: "50K+ Customers",
    subtitle: "Growing Every Day",
    icon: Users,
    tone: "bg-[color-mix(in_oklab,var(--marigold)_16%,transparent)] text-marigold",
  },
  {
    title: "Fast Delivery",
    subtitle: "Average 30 Minutes",
    icon: Truck,
    tone: "bg-[color-mix(in_oklab,var(--violet)_16%,transparent)] text-violet",
  },
];

const HeroIllustration = () => {
  return (
    <div className="relative hidden items-center justify-center lg:flex">

      <div className="absolute h-96 w-96 rounded-full bg-gradient-marigold opacity-20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        className="relative w-[340px] rounded-[36px] border border-border bg-card shadow-lifted"
      >

        <div className="rounded-t-[36px] bg-gradient-ai p-8 text-white">

          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6" />
            <h2 className="font-display text-2xl font-medium">
              LocalDukaan.ai
            </h2>
          </div>

          <p className="mt-4 text-sm text-white/90 leading-relaxed">
            Empowering neighbourhood businesses with AI-powered
            hyperlocal commerce.
          </p>

        </div>

        <div className="space-y-4 p-6">

          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <Card
                key={item.title}
                className="interactive-lift border-border shadow-soft"
              >
                <CardContent className="flex items-center gap-4 p-4">

                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.tone}`}
                  >
                    <Icon size={22} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground">
                      {item.title}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      {item.subtitle}
                    </p>
                  </div>

                </CardContent>
              </Card>
            );
          })}

        </div>

      </motion.div>

      {/* Floating Card */}

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
        transition={{
          opacity: { duration: .6, delay: .5 },
          x: { duration: .6, delay: .5 },
          y: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="glass absolute -left-8 top-14 w-52 rounded-2xl shadow-lifted"
      >
        <div className="flex items-center gap-3 p-4">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-marigold text-white">
            <ShieldCheck size={18} />
          </div>

          <div>
            <p className="text-sm font-semibold">
              Trusted Platform
            </p>

            <span className="text-xs text-muted-foreground">
              Secure & Reliable
            </span>
          </div>

        </div>
      </motion.div>

      {/* Floating Card */}

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0, y: [0, 12, 0] }}
        transition={{
          opacity: { duration: .6, delay: .7 },
          x: { duration: .6, delay: .7 },
          y: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="glass absolute -right-8 bottom-20 w-56 rounded-2xl shadow-lifted"
      >
        <div className="flex items-center gap-3 p-4">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-ai text-white">
            <MapPin size={18} />
          </div>

          <div>
            <p className="text-sm font-semibold">
              Serving Communities
            </p>

            <span className="text-xs text-muted-foreground">
              Across Multiple Cities
            </span>
          </div>

        </div>
      </motion.div>

    </div>
  );
};

export default HeroIllustration;