import { ShoppingBasket, UtensilsCrossed, Pill, Sparkles } from "lucide-react";

const prompts = [
  {
    title: "Find nearby grocery stores",
    icon: ShoppingBasket,
    color: "bg-jade/15 text-jade",
  },
  {
    title: "Suggest dinner under ₹500",
    icon: UtensilsCrossed,
    color: "bg-marigold/15 text-marigold",
  },
  {
    title: "Nearest pharmacy open now",
    icon: Pill,
    color: "bg-destructive/15 text-destructive",
  },
  {
    title: "AI Product Recommendation",
    icon: Sparkles,
    color: "bg-violet/15 text-violet",
  },
];

const PromptSuggestions = () => {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2">
      {prompts.map((item) => {
        const Icon = item.icon;

        return (
          <button
            key={item.title}
            type="button"
            className="interactive-lift group flex flex-col rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition-all hover:border-primary/40 hover:shadow-card"
          >
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
              <Icon size={20} />
            </div>

            <h3 className="mt-4 font-semibold text-foreground">
              {item.title}
            </h3>

            <p className="mt-1 text-xs text-muted-foreground">
              Click to ask the assistant instantly.
            </p>
          </button>
        );
      })}
    </div>
  );
};

export default PromptSuggestions;