import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  ShoppingBasket,
  Pizza,
  Pill,
  MapPin,
  Sparkles,
} from "lucide-react";

const nearbyStores = [
  {
    name: "Fresh Grocery",
    meta: "10 mins away",
    price: "₹120",
    icon: ShoppingBasket,
    tone: "bg-[color-mix(in_oklab,var(--jade)_16%,transparent)] text-jade",
  },
  {
    name: "Pizza Hub",
    meta: "20 mins away",
    price: "₹299",
    icon: Pizza,
    tone: "bg-[color-mix(in_oklab,var(--marigold)_16%,transparent)] text-marigold",
  },
  {
    name: "Apollo Pharmacy",
    meta: "15 mins away",
    price: "₹89",
    icon: Pill,
    tone: "bg-[color-mix(in_oklab,var(--destructive)_14%,transparent)] text-destructive",
  },
];

const HeroIllustration = () => {
  return (
    <div className="relative hidden items-center justify-center lg:flex">
      {/* Ambient glow behind the phone */}
      <div className="absolute h-96 w-96 rounded-full bg-gradient-marigold opacity-20 blur-3xl" />

      {/* Phone mockup */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-[590px] w-[300px] overflow-hidden rounded-[40px] border-[6px] border-ink bg-card shadow-lifted"
      >
        <div className="mx-auto mt-4 h-6 w-32 rounded-full bg-ink" />

        <div className="p-5">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet">
            <Sparkles className="h-3.5 w-3.5" />
            AI Recommendation
          </p>

          <h2 className="mt-2 font-display text-xl font-medium text-foreground">
            Nearby Stores
          </h2>

          <div className="mt-6 space-y-3">
            {nearbyStores.map((store) => {
              const Icon = store.icon;
              return (
                <Card
                  key={store.name}
                  className="interactive-lift border-border shadow-soft"
                >
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${store.tone}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">
                          {store.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {store.meta}
                        </p>
                      </div>
                    </div>

                    <span className="font-display text-base font-medium text-primary">
                      {store.price}
                    </span>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Floating card 1 — live tracking, gentle ambient float */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.5 },
          x: { duration: 0.6, delay: 0.5 },
          y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
        }}
        className="glass absolute -left-8 top-16 w-52 rounded-2xl shadow-lifted"
      >
        <div className="flex items-center gap-3 p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-marigold text-white">
            <MapPin className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Live Tracking</p>
            <span className="text-xs text-muted-foreground">Order arriving...</span>
          </div>
        </div>
      </motion.div>

      {/* Floating card 2 — AI suggestion, gentle ambient float, offset phase */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0, y: [0, 12, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.7 },
          x: { duration: 0.6, delay: 0.7 },
          y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.4 },
        }}
        className="glass absolute -right-6 bottom-24 w-56 rounded-2xl shadow-lifted"
      >
        <div className="flex items-center gap-3 p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-ai text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">AI Suggestion</p>
            <span className="text-xs text-muted-foreground">Buy milk & bread today</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroIllustration;
