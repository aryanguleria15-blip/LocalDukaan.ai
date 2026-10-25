import { Link } from "react-router-dom";
import { Receipt, RotateCcw, ChevronRight } from "lucide-react";
import toast from "react-hot-toast";
import StatusBadge from "./StatusBadge";

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const OrderCard = ({ order, total }) => {
  const orderId = order._id || order.id;
  const orderDate = order.createdAt || order.placedOn;

  const isTrackable = !["Delivered", "Cancelled"].includes(order.status);

  const items = Array.isArray(order.items) ? order.items : [];

  const storeNames = [
    ...new Set(
      items.map((item) => item.storeName).filter(Boolean)
    ),
  ];

  const storeLabel =
    storeNames.length > 0
      ? storeNames.join(", ")
      : order.storeName || "Local Store";

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="break-all font-semibold text-foreground">
            Order ID: {orderId}
          </p>

          <p className="mt-0.5 text-sm text-muted-foreground">
            {storeLabel} · {formatDate(orderDate)}
          </p>
        </div>

        <StatusBadge status={order.status} />
      </div>

      <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
        {items.map((item, index) => (
          <li
            key={item._id || item.id || `${item.productId}-${index}`}
          >
            {item.quantity} × {item.name}
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <span className="text-lg font-bold text-foreground">
          ₹{Number(total ?? order.total ?? 0).toLocaleString("en-IN")}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => toast("Invoice download coming soon")}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Receipt size={14} />
            Invoice
          </button>

          <button
            type="button"
            onClick={() => toast.success("Reorder feature coming soon")}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <RotateCcw size={14} />
            Reorder
          </button>

          {isTrackable && orderId && (
            <Link
              to={`/orders/${orderId}`}
              className="flex items-center gap-1 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-primary/90"
            >
              Track Order
              <ChevronRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderCard;