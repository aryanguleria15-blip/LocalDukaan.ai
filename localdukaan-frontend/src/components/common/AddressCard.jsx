import { MapPin, Phone, Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * @param {object} props
 * @param {object} props.address
 * @param {boolean} [props.selected]
 * @param {(id: number) => void} [props.onSelect]
 * @param {(id: number) => void} [props.onEdit]
 * @param {(id: number) => void} [props.onDelete]
 */
const AddressCard = ({ address, selected = false, onSelect, onEdit, onDelete }) => {
  const selectable = Boolean(onSelect);
  const addressId = address._id || address.id;

  return (
    <div
      role={selectable ? "button" : undefined}
      tabIndex={selectable ? 0 : undefined}
      onClick={() => onSelect?.(addressId)}
      onKeyDown={(event) => {
        if (selectable && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onSelect(addressId);
        }
      }}
      className={cn(
        "rounded-2xl border p-5 transition-all duration-300",
        selectable && "cursor-pointer hover:-translate-y-0.5 hover:shadow-card",
        selected ? "border-primary bg-primary/10 shadow-card" : "border-border bg-card"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
            <MapPin size={16} />
          </span>
          <div>
            <span className="font-semibold text-foreground">{address.label}</span>
            {address.isDefault && (
              <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                Default
              </span>
            )}
          </div>
        </div>

        {(onEdit || onDelete) && (
          <div className="flex items-center gap-1">
            {onEdit && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onEdit(addressId);
                }}
                aria-label="Edit address"
                className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
              >
                <Pencil size={14} />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onDelete(addressId);
                }}
                aria-label="Delete address"
                className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        )}
      </div>

      <p className="mt-3 text-sm text-muted-foreground">
        {address.name} · {address.line1}, {address.line2}, {address.city}, {address.state} -{" "}
        {address.pincode}
      </p>

      <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Phone size={13} />
        {address.phone}
      </p>
    </div>
  );
};

export default AddressCard;
