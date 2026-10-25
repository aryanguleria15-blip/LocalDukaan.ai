import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  Mail,
  Phone,
  MapPin,
  Bot,
  Clock3,
  Star,
  CheckCircle2,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "support@localdukaan.ai",
    subtitle: "Email Support",
    tone:
      "bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] text-violet",
  },
  {
    icon: Phone,
    title: "+91 98765 43210",
    subtitle: "Customer Care",
    tone:
      "bg-[color-mix(in_oklab,var(--jade)_16%,transparent)] text-jade",
  },
  {
    icon: MapPin,
    title: "Chandigarh, India",
    subtitle: "Head Office",
    tone:
      "bg-[color-mix(in_oklab,var(--marigold)_16%,transparent)] text-marigold",
  },
];

const HeroIllustration = () => {
  return (
    <div className="relative hidden items-center justify-center lg:flex">

      {/* Background Glow */}

      <div className="absolute h-[430px] w-[430px] rounded-full bg-gradient-ai opacity-20 blur-3xl" />

      {/* Main Card */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative w-[370px] overflow-hidden rounded-[34px] border border-border bg-card shadow-lifted"
      >

        {/* Header */}

        <div className="bg-gradient-ai p-8 text-white">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                <Bot size={24} />
              </div>

              <div>

                <h3 className="font-display text-2xl font-medium">
                  AI Support
                </h3>

                <p className="text-sm text-white/80">
                  LocalDukaan.ai
                </p>

              </div>

            </div>

            <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 backdrop-blur-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-medium">
                Online
              </span>
            </div>

          </div>

        </div>

        {/* Contact List */}

        <div className="space-y-4 p-6">

          {contactInfo.map((item) => {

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
                    <Icon size={20} />
                  </div>

                  <div>

                    <h4 className="font-medium text-foreground">
                      {item.title}
                    </h4>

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

      {/* Floating Card 1 */}

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="glass absolute -left-8 top-14 w-52 rounded-2xl shadow-lifted"
      >
        <div className="flex items-center gap-3 p-4">

          <Clock3 className="text-marigold" />

          <div>

            <p className="text-sm font-semibold">
              Avg. Response
            </p>

            <span className="text-xs text-muted-foreground">
              Under 30 Minutes
            </span>

          </div>

        </div>
      </motion.div>

      {/* Floating Card 2 */}

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="glass absolute -right-8 bottom-24 w-52 rounded-2xl shadow-lifted"
      >
        <div className="flex items-center gap-3 p-4">

          <Star className="text-yellow-500 fill-yellow-500" />

          <div>

            <p className="text-sm font-semibold">
              Customer Rating
            </p>

            <span className="text-xs text-muted-foreground">
              4.9 / 5.0
            </span>

          </div>

        </div>
      </motion.div>

      {/* Floating Card 3 */}

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="glass absolute bottom-4 left-12 w-56 rounded-2xl shadow-lifted"
      >
        <div className="flex items-center gap-3 p-4">

          <CheckCircle2 className="text-jade" />

          <div>

            <p className="text-sm font-semibold">
              5,000+ Queries Solved
            </p>

            <span className="text-xs text-muted-foreground">
              Trusted Support Team
            </span>

          </div>

        </div>
      </motion.div>

    </div>
  );
};

export default HeroIllustration;
