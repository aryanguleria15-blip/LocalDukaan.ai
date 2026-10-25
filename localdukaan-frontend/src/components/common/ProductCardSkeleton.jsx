import Skeleton from "./Skeleton";

const ProductCardSkeleton = () => {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
      <Skeleton className="h-44 w-full rounded-none sm:h-52" />

      <div className="space-y-3 p-4">
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-3.5 w-1/3" />

        <div className="flex items-center justify-between pt-1">
          <Skeleton className="h-6 w-14" />
          <Skeleton className="h-4 w-10" />
        </div>

        <Skeleton className="h-10 w-full rounded-xl" />
      </div>
    </div>
  );
};

export default ProductCardSkeleton;
