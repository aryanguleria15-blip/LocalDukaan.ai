import {
  ShoppingBasket,
  UtensilsCrossed,
  Pill,
  Smartphone,
} from "lucide-react";

const tone = (color) =>
  `bg-[color-mix(in_oklab,var(--${color})_14%,transparent)] text-${color}`;

export const categories = [
  {
    title: "Grocery",
    stores: "120+ Stores",
    icon: ShoppingBasket,
    color: tone("jade"),
  },
  {
    title: "Food",
    stores: "340+ Restaurants",
    icon: UtensilsCrossed,
    color: tone("marigold"),
  },
  {
    title: "Pharmacy",
    stores: "65+ Chemists",
    icon: Pill,
    color: "bg-destructive/10 text-destructive",
  },
  {
    title: "Electronics",
    stores: "150+ Tech Shops",
    icon: Smartphone,
    color: tone("violet"),
  },
];
