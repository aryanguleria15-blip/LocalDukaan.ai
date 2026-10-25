import { useState } from "react";
import { Tag, X, CheckCircle2 } from "lucide-react";

// Demo-only coupon catalogue — purely client-side, no backend involved.
const AVAILABLE_COUPONS = {
  SAVE10: { label: "10% off", getDiscount: (subtotal) => Math.round(subtotal * 0.1) },
  WELCOME50: { label: "₹50 off", getDiscount: () => 50 },
};

/**
 * @param {object} props
 * @param {number} props.subtotal
 * @param {(discount: number, code: string | null) => void} props.onApply
 */
const CouponCard = ({ subtotal, onApply, vouchers = [] }) => {
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(null);
  const [error, setError] = useState("");

  const handleApply = () => {
    const normalized = code.trim().toUpperCase();
    const voucher = vouchers.find((item) => item.code === normalized && item.status === "available" && new Date(item.expiresAt) > new Date());
    const coupon = voucher ? { label: voucher.label, getDiscount: () => subtotal >= voucher.minOrder ? voucher.amount : 0, voucher } : AVAILABLE_COUPONS[normalized];

    if (!coupon) {
      setError("Invalid or expired coupon code");
      setApplied(null);
      onApply(0, null);
      return;
    }

    const discount = coupon.getDiscount(subtotal);
    if (voucher && discount === 0) {
      setError(`This voucher needs a ₹${voucher.minOrder} order`);
      onApply(0, null);
      return;
    }
    setApplied({ code: normalized, ...coupon, discount });
    setError("");
    onApply(discount, normalized);
  };

  const handleRemove = () => {
    setApplied(null);
    setCode("");
    setError("");
    onApply(0, null);
  };

  if (applied) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-jade/30 bg-jade/10 px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-medium text-jade">
          <CheckCircle2 size={16} />
          <span>
            "{applied.code}" applied — {applied.label}
          </span>
        </div>
        <button
          type="button"
          onClick={handleRemove}
          aria-label="Remove coupon"
          className="rounded-lg p-1 text-jade transition-colors hover:bg-jade/15"
        >
          <X size={16} />
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 rounded-xl border border-border bg-muted px-4 py-2.5 focus-within:border-primary focus-within:bg-card focus-within:ring-4 focus-within:ring-primary/15">
        <Tag size={16} className="shrink-0 text-muted-foreground" />
        <input
          type="text"
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            setError("");
          }}
          placeholder="Enter coupon code"
          aria-label="Coupon code"
          className="flex-1 bg-transparent text-sm text-foreground uppercase outline-none placeholder:normal-case placeholder:text-muted-foreground"
        />
        <button
          type="button"
          onClick={handleApply}
          disabled={!code.trim()}
          className="shrink-0 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:bg-muted-foreground/30"
        >
          Apply
        </button>
      </div>

      {error && <p className="mt-2 text-xs font-medium text-destructive">{error}</p>}
      <p className="mt-2 text-xs text-muted-foreground">Try SAVE10 or WELCOME50{vouchers.length ? ", or a reward from your wallet" : ""}</p>
    </div>
  );
};

export default CouponCard;
