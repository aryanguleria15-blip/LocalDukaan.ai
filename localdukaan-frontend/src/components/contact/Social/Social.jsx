import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Camera,
  Code2,
  Users,
  ArrowUpRight,
} from "lucide-react";

const socialLinks = [
  {
    name: "Instagram",
    icon: Camera,
    href: "https://instagram.com/localdukaan",
    description: "Follow our latest updates",
    hover:
      "hover:border-pink-500/40 hover:shadow-[0_20px_60px_rgba(236,72,153,0.25)]",
    iconBg:
      "bg-[color-mix(in_oklab,#ec4899_18%,transparent)] text-pink-500",
  },
  {
    name: "LinkedIn",
    icon: BriefcaseBusiness,
    href: "https://linkedin.com",
    description: "Connect with our team",
    hover:
      "hover:border-blue-500/40 hover:shadow-[0_20px_60px_rgba(59,130,246,0.25)]",
    iconBg:
      "bg-[color-mix(in_oklab,#3b82f6_18%,transparent)] text-blue-500",
  },
  {
    name: "GitHub",
    icon: Code2,
    href: "https://github.com",
    description: "Explore our projects",
    hover:
      "hover:border-gray-400/40 hover:shadow-[0_20px_60px_rgba(120,120,120,0.25)]",
    iconBg:
      "bg-[color-mix(in_oklab,#6b7280_18%,transparent)] text-foreground",
  },
  {
    name: "Facebook",
    icon: Users,
    href: "https://facebook.com",
    description: "Join our community",
    hover:
      "hover:border-sky-500/40 hover:shadow-[0_20px_60px_rgba(14,165,233,0.25)]",
    iconBg:
      "bg-[color-mix(in_oklab,#0ea5e9_18%,transparent)] text-sky-500",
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

const Social = () => {
  return (
    <section className="relative overflow-hidden py-28">

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          {...fadeUp()}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            Follow Us
          </span>

          <h2 className="mt-6 font-display text-4xl font-medium lg:text-5xl">
            Stay
            <span className="text-gradient-marigold"> Connected</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Follow LocalDukaan.ai across your favourite platforms for updates,
            product launches, offers, and community news.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">

          {socialLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.name}
                {...fadeUp(index * 0.08)}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group rounded-[28px] border border-border bg-card/70 p-8 backdrop-blur-sm shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-lifted ${item.hover}`}
              >
                <div className="flex items-start justify-between">

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${item.iconBg}`}
                  >
                    <Icon size={30} />
                  </div>

                  <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />

                </div>

                <h3 className="mt-8 font-display text-2xl font-medium">
                  {item.name}
                </h3>

                <p className="mt-3 text-muted-foreground">
                  {item.description}
                </p>

              </motion.a>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default Social;
