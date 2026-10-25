import { cn } from "@/lib/utils";

/**
 * @param {object} props
 * @param {number} props.subtotal
 * @param {number} [props.discount]
 * @param {number} props.deliveryFee
 * @param {number} props.tax
 * @param {React.ReactNode} [props.children] - extra slot (e.g. coupon input) rendered above the totals
 * @param {React.ReactNode} [props.footer] - CTA button(s)
 * @param {string} [props.title]
 */
const PriceSummary = ({
  subtotal,
  discount = 0,
  deliveryFee,
  tax,
  children,
  footer,
  title = "Order Summary",
  deliveryLabel,
}) => {
  const total = Math.max(0, subtotal - discount + deliveryFee + tax);

  const rows = [
    { label: "Subtotal", value: subtotal },
    ...(discount > 0 ? [{ label: "Coupon Discount", value: -discount, highlight: true }] : []),
    { label: "Delivery Charges", value: deliveryFee, free: deliveryFee === 0, freeLabel: deliveryLabel },
    { label: "Taxes & Fees", value: tax },
  ];

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
      <h2 className="text-lg font-bold text-foreground">{title}</h2>

      {children && <div className="mt-5">{children}</div>}

      <div className="mt-5 space-y-3 border-t border-border pt-5 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between">
            <span className="text-muted-foreground">{row.label}</span>
            <span
              className={cn(
                "font-medium",
                row.highlight ? "text-jade" : "text-foreground",
                row.free && "text-jade"
              )}
            >
              {row.free ? (row.freeLabel || "FREE") : `${row.value < 0 ? "-" : ""}₹${Math.abs(row.value)}`}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
        <span className="text-base font-bold text-foreground">To Pay</span>
        <span className="font-display text-2xl font-medium text-gradient-marigold">₹{total}</span>
      </div>

      {footer && <div className="mt-6">{footer}</div>}
    </div>
  );
};

export default PriceSummary;
