import { AnimatePresence, motion } from "framer-motion";
import { Star, SlidersHorizontal, X, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Reusable filter panel. Renders as a static column on desktop and a
 * slide-over drawer on mobile (controlled by `open`/`onClose`).
 *
 * Every section is optional — pass only the props relevant to the page
 * consuming it (e.g. Stores uses categories + rating + delivery time,
 * Products uses categories + price + rating + availability).
 */
const FilterSidebar = ({
  open,
  onClose,
  categories,
  selectedCategories,
  onToggleCategory,
  maxPrice,
  priceValue,
  onPriceChange,
  minRating,
  onMinRatingChange,
  inStockOnly,
  onInStockChange,
  deliveryOptions,
  selectedDelivery,
  onDeliveryChange,
  onClear,
  resultCount,
}) => {
  const content = (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between border-b border-border px-6 py-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-primary" />
          <h2 className="text-lg font-bold text-foreground">Filters</h2>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onClear}
            className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
          >
            <RotateCcw size={13} />
            Clear
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted lg:hidden"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-8 overflow-y-auto overscroll-contain px-6 py-6 [scrollbar-width:thin]">
        {/* Category */}
        {categories && (
          <fieldset>
            <legend className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Category
            </legend>
            <div className="mt-4 space-y-3">
              {categories.map((category) => {
                const checked = selectedCategories?.includes(category);
                return (
                  <label
                    key={category}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-1 py-1 text-sm text-foreground transition-colors hover:bg-muted"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleCategory(category)}
                      className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
                    />
                    {category}
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {/* Price */}
        {typeof maxPrice === "number" && (
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Max Price
            </h3>
            <div className="mt-4">
              <input
                type="range"
                min={0}
                max={maxPrice}
                step={10}
                value={priceValue}
                onChange={(event) => onPriceChange(Number(event.target.value))}
                className="w-full accent-primary"
                aria-label="Maximum price"
              />
              <div className="mt-2 flex items-center justify-between text-sm text-muted-foreground">
                <span>₹0</span>
                <span className="font-semibold text-foreground">Under ₹{priceValue}</span>
              </div>
            </div>
          </div>
        )}

        {/* Rating */}
        {typeof minRating === "number" && (
          <fieldset>
            <legend className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Minimum Rating
            </legend>
            <div className="mt-4 flex flex-wrap gap-2">
              {[4.5, 4, 3, 0].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => onMinRatingChange(rating)}
                  className={cn(
                    "flex items-center gap-1 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                    minRating === rating
                      ? "border-primary bg-primary text-white"
                      : "border-border text-muted-foreground hover:border-primary/40"
                  )}
                >
                  {rating === 0 ? (
                    "Any"
                  ) : (
                    <>
                      <Star size={13} className="fill-current" />
                      {rating}+
                    </>
                  )}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {/* Delivery time */}
        {deliveryOptions && (
          <fieldset>
            <legend className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Delivery Time
            </legend>
            <div className="mt-4 space-y-3">
              {deliveryOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-3 text-sm text-foreground"
                >
                  <input
                    type="radio"
                    name="delivery-time"
                    checked={selectedDelivery === option.value}
                    onChange={() => onDeliveryChange(option.value)}
                    className="h-4 w-4 border-border text-primary focus:ring-primary"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {/* Availability */}
        {typeof inStockOnly === "boolean" && (
          <label className="flex cursor-pointer items-center justify-between rounded-xl border border-border px-4 py-3">
            <span className="text-sm font-medium text-foreground">In stock only</span>
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(event) => onInStockChange(event.target.checked)}
              className="h-4 w-4 rounded border-border text-primary focus:ring-primary"
            />
          </label>
        )}
      </div>

      {typeof resultCount === "number" && (
        <div className="border-t border-border px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-primary py-3 font-semibold text-white shadow-card transition-colors hover:bg-primary/90 lg:hidden"
          >
            Show {resultCount} results
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop: static sidebar */}
      <aside className="sticky top-24 hidden h-[calc(100vh-7rem)] w-72 shrink-0 overflow-hidden rounded-3xl border border-border bg-card shadow-soft lg:block">
        {content}
      </aside>

      {/* Mobile: slide-over drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              className="fixed inset-y-0 left-0 z-50 h-[100dvh] w-[88%] max-w-sm bg-card shadow-lifted lg:hidden"
            >
              {content}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default FilterSidebar;
