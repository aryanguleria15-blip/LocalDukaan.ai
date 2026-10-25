import { SlidersHorizontal, Sparkles } from "lucide-react";
import SortDropdown from "@/components/common/SortDropdown";

const SORT_OPTIONS = [
  { value: "default", label: "Sort By" },
  { value: "rating", label: "⭐ Highest Rating" },
  { value: "distance", label: "📍 Nearest First" },
  { value: "delivery", label: "🚚 Fastest Delivery" },
  { value: "az", label: "🔤 A → Z" },
  { value: "za", label: "🔤 Z → A" },
];

const StoreToolbar = ({ sortBy, setSortBy, totalStores, onOpenFilters }) => {
  return (
    <div className="mt-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

      {/* Left Side */}
      <div>
        <div className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary animate-pulse" />

          <h2 className="text-2xl font-bold text-foreground">
            AI Recommended Near You
          </h2>
        </div>

        <p className="mt-2 text-muted-foreground">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {totalStores}
          </span>{" "}
          {totalStores === 1 ? "store" : "stores"} near your location
        </p>
      </div>

      {/* Right Side */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <SortDropdown value={sortBy} onChange={setSortBy} options={SORT_OPTIONS} label="Sort stores" />

        {/* Filter Button */}
        <button
          type="button"
          onClick={onOpenFilters}
          className="flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:bg-primary/10 hover:text-primary hover:shadow-lifted lg:hidden"
        >
          <SlidersHorizontal size={18} />
          <span className="font-medium">Filter</span>
        </button>

      </div>

    </div>
  );
};

export default StoreToolbar;
