import { CreditCard, Smartphone, Banknote, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS = {
  card: CreditCard,
  upi: Smartphone,
  cod: Banknote,
};

/**
 * @param {object} props
 * @param {object} props.method
 * @param {boolean} [props.selected]
 * @param {(id: number) => void} [props.onSelect]
 * @param {(id: number) => void} [props.onDelete]
 */
const PaymentCard = ({ method, selected = false, onSelect, onDelete }) => {
  const Icon = ICONS[method.type] ?? CreditCard;
  const selectable = Boolean(onSelect);

  return (
    <div
      role={selectable ? "button" : undefined}
      tabIndex={selectable ? 0 : undefined}
      onClick={() => onSelect?.(method.id)}
      onKeyDown={(event) => {
        if (selectable && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onSelect(method.id);
        }
      }}
      className={cn(
        "flex items-center justify-between gap-3 rounded-2xl border p-5 transition-all duration-300",
        selectable && "cursor-pointer hover:-translate-y-0.5 hover:shadow-card",
        selected ? "border-primary bg-primary/10 shadow-card" : "border-border bg-card"
      )}
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Icon size={18} />
        </span>
        <div>
          <p className="font-semibold text-foreground">{method.label}</p>
          <p className="text-sm text-muted-foreground">
            {method.detail}
            {method.expiry && ` · Exp ${method.expiry}`}
          </p>
        </div>
      </div>

      {onDelete && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onDelete(method.id);
          }}
          aria-label="Remove payment method"
          className="shrink-0 rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
        >
          <Trash2 size={14} />
        </button>
      )}
    </div>
  );
};

export default PaymentCard;
