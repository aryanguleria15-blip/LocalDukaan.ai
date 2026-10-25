import { Link, useLocation } from "react-router-dom";
import {
  ShoppingBasket,
  UtensilsCrossed,
  Pill,
  Smartphone,
} from "lucide-react";

const categories = [
  { name: "Grocery", icon: ShoppingBasket, path: "/products?category=Grocery" },
  { name: "Food", icon: UtensilsCrossed, path: "/products?category=Food" },
  { name: "Pharmacy", icon: Pill, path: "/products?category=Pharmacy" },
  { name: "Electronics", icon: Smartphone, path: "/products?category=Electronics" },
];

const CategoryPills = () => {
  const location = useLocation();

  return (
    <div className="mt-5 flex flex-wrap gap-2.5">
      {categories.map(({ name, icon: Icon, path }) => {
        const isActive = location.pathname + location.search === path;

        return (
          <Link
            key={name}
            to={path}
            className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 ${
              isActive
                ? "border-transparent bg-gradient-marigold text-white shadow-glow-marigold"
                : "border-border bg-card text-muted-foreground shadow-soft hover:border-primary/40 hover:text-primary"
            }`}
          >
            <Icon className="h-4 w-4" />
            {name}
          </Link>
        );
      })}
    </div>
  );
};

export default CategoryPills;
