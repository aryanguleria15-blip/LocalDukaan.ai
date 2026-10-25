import { Clock3, Headphones, Star } from "lucide-react";

const stats = [
  {
    number: "24/7",
    label: "Customer Support",
    icon: Headphones,
    tone: "bg-[color-mix(in_oklab,var(--jade)_16%,transparent)] text-jade",
  },
  {
    number: "<30 min",
    label: "Average Response",
    icon: Clock3,
    tone: "bg-[color-mix(in_oklab,var(--marigold)_16%,transparent)] text-marigold",
  },
  {
    number: "99%",
    label: "Satisfaction Rate",
    icon: Star,
    tone: "bg-[color-mix(in_oklab,var(--violet)_14%,transparent)] text-violet",
  },
];

const HeroStats = () => {
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="interactive-lift group flex items-center gap-3.5 rounded-2xl border border-border bg-card/70 px-4 py-3 backdrop-blur-sm shadow-soft"
          >
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${item.tone}`}
            >
              <Icon size={20} />
            </div>

            <div>
              <h3 className="font-display text-xl font-medium tracking-tight text-foreground">
                {item.number}
              </h3>

              <p className="text-xs font-medium text-muted-foreground">
                {item.label}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HeroStats;