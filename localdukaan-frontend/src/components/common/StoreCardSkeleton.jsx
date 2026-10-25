import Skeleton from "./Skeleton";

const StoreCardSkeleton = () => {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
      <Skeleton className="h-56 w-full rounded-none" />

      <div className="p-6">
        <div className="flex justify-between gap-4">
          <div className="flex-1 space-y-3">
            <Skeleton className="h-7 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <Skeleton className="h-10 w-16 shrink-0" />
        </div>

        <div className="mt-5 flex gap-4">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-20" />
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <Skeleton className="h-9 w-24 rounded-full" />
          <Skeleton className="h-9 flex-1 rounded-xl" />
        </div>
      </div>
    </div>
  );
};

export default StoreCardSkeleton;
