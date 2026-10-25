import {
  ShoppingBasket,
  Pizza,
  Pill,
  Store,
} from "lucide-react";

const filters = [
  {
    name: "All",
    icon: Store,
  },
  {
    name: "Grocery",
    icon: ShoppingBasket,
  },
  {
    name: "Food",
    icon: Pizza,
  },
  {
    name: "Pharmacy",
    icon: Pill,
  },
];

const StoreFilters = ({ selectedCategories, onToggleCategory, onClearCategories }) => {
  return (
    <div className="mt-8 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]">
      {filters.map(({ name, icon: Icon }) => (
        <button
          key={name}
          type="button"
          onClick={() => name === "All" ? onClearCategories() : onToggleCategory(name)}
          className={`flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 font-medium transition-all duration-300 hover:-translate-y-0.5 ${
            (name === "All" ? selectedCategories.length === 0 : selectedCategories.includes(name))
              ? "border-transparent bg-gradient-marigold text-white shadow-glow-marigold"
              : "border-border bg-card hover:border-primary hover:bg-primary/10 hover:text-primary"
          }`}
        >
          <Icon size={18} />
          {name}
        </button>
      ))}
    </div>
  );
};

export default StoreFilters;
