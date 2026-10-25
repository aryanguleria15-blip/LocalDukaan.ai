import { ArrowRight } from "lucide-react";

const categoryMetadata = {
  Grocery: "Fresh essentials & daily supplies",
  Food: "Meals from local favourites",
  Pharmacy: "Health & wellness delivered",
  Electronics: "Gadgets, accessories & tech",
};

const CategoryCard = ({ title, stores, icon: Icon, color }) => {
  return (
    <div className="group interactive-lift relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:border-primary/40 hover:shadow-card cursor-pointer">
      {/* Corner glow on hover */}
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/0 blur-2xl transition-colors duration-500 group-hover:bg-primary/15" />

      <div>
        {/* Icon */}
        <div
          className={`relative flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${color}`}
        >
          <Icon size={26} />
        </div>

        {/* Content */}
        <h3 className="relative mt-6 font-display text-xl font-medium text-foreground group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>

        <p className="relative mt-1.5 text-sm font-semibold text-primary/90">{stores}</p>
        <p className="relative mt-1 text-sm text-muted-foreground/80">
          {categoryMetadata[title] || "Trusted local picks nearby"}
        </p>
      </div>

      {/* Explore */}
      <div className="relative mt-6 flex items-center gap-2 text-sm font-semibold text-primary">
        Explore
        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1.5"
        />
      </div>
    </div>
  );
};

export default CategoryCard;
