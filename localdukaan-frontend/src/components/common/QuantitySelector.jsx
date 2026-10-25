import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * @param {object} props
 * @param {number} props.quantity
 * @param {(next: number) => void} props.onChange
 * @param {number} [props.min]
 * @param {number} [props.max]
 * @param {"sm"|"md"} [props.size]
 */
const QuantitySelector = ({ quantity, onChange, min = 1, max = 99, size = "md" }) => {
  const isSmall = size === "sm";

  return (
    <div className="flex items-center rounded-xl border border-border">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className={cn(
          "text-muted-foreground transition-colors hover:text-primary disabled:opacity-40",
          isSmall ? "p-2" : "p-3"
        )}
      >
        <Minus size={isSmall ? 14 : 16} />
      </button>

      <span
        className={cn(
          "text-center font-semibold text-foreground",
          isSmall ? "w-7 text-sm" : "w-10"
        )}
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className={cn(
          "text-muted-foreground transition-colors hover:text-primary disabled:opacity-40",
          isSmall ? "p-2" : "p-3"
        )}
      >
        <Plus size={isSmall ? 14 : 16} />
      </button>
    </div>
  );
};

export default QuantitySelector;
