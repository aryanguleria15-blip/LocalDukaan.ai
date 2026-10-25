import { cn } from "@/lib/utils";

/**
 * Base skeleton block. Compose into feature-specific skeletons
 * (e.g. StoreCardSkeleton, ProductCardSkeleton) rather than using
 * raw pulsing divs throughout the app.
 */
const Skeleton = ({ className = "", ...props }) => {
  return (
    <div
      className={cn("animate-pulse rounded-xl bg-muted/80", className)}
      aria-hidden="true"
      {...props}
    />
  );
};

export default Skeleton;
