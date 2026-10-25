import { Grid2X2, Store, Users } from "lucide-react";

const stats = [
  {
    number: "20+",
    label: "Categories",
    icon: Grid2X2,
    tone: "bg-[color-mix(in_oklab,var(--marigold)_14%,transparent)] text-marigold",
  },
  {
    number: "500+",
    label: "Partner Stores",
    icon: Store,
    tone: "bg-[color-mix(in_oklab,var(--jade)_16%,transparent)] text-jade",
  },
  {
    number: "50K+",
    label: "Happy Customers",
    icon: Users,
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
