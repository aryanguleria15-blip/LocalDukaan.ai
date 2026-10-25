import { cn } from "@/lib/utils";

const STATUS_STYLES = {
  Delivered: "bg-jade/15 text-jade",
  "Out for Delivery": "bg-violet/15 text-violet",
  Processing: "bg-marigold-light/20 text-marigold-dark",
  Confirmed: "bg-violet/10 text-violet",
  Cancelled: "bg-destructive/10 text-destructive",
};

const StatusBadge = ({ status }) => {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        STATUS_STYLES[status] ?? "bg-muted text-muted-foreground"
      )}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
