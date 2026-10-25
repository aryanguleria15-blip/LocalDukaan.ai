import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchX } from "lucide-react";
import StoreFilters from "./StoreFilters";
import StoreSearch from "./StoreSearch";
import StoreToolbar from "./StoreToolbar";
import StoreCard from "./StoreCard";
import stores from "./storesData";
import FilterSidebar from "@/components/common/FilterSidebar";
import StoreCardSkeleton from "@/components/common/StoreCardSkeleton";
import EmptyState from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

import Container from "@/components/common/Container";

const DELIVERY_OPTIONS = [
  { value: "any", label: "Any time" },
  { value: "15", label: "Under 15 mins" },
  { value: "30", label: "Under 30 mins" },
];

const Stores = () => {
  const [searchParams] = useSearchParams();
  const qParam = searchParams.get("q") || searchParams.get("search") || "";
  const catParam = searchParams.get("category");

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(qParam);
  const [selectedCategories, setSelectedCategories] = useState(catParam ? [catParam] : []);

  useEffect(() => {
    const q = searchParams.get("q") || searchParams.get("search") || "";
    if (q) setSearch(q);
    const cat = searchParams.get("category");
    if (cat) setSelectedCategories([cat]);
  }, [searchParams]);
  const [sortBy, setSortBy] = useState("default");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [deliveryTime, setDeliveryTime] = useState("any");
  const storeCategories = useMemo(() => [...new Set(stores.map((store) => store.category))], []);

  // Simulate a network fetch so the skeleton state has a real purpose.
  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timeout);
  }, []);

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setMinRating(0);
    setDeliveryTime("any");
  };

  // Search + Category Filter + Sorting
  const filteredStores = useMemo(() => {
    return stores
      .filter((store) => {
        const matchesSearch =
          store.name.toLowerCase().includes(search.toLowerCase()) ||
          store.category.toLowerCase().includes(search.toLowerCase()) ||
          store.description.toLowerCase().includes(search.toLowerCase());

        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(store.category);

        const matchesRating = store.rating >= minRating;

        const matchesDelivery =
          deliveryTime === "any" || parseInt(store.delivery) <= parseInt(deliveryTime);

        return matchesSearch && matchesCategory && matchesRating && matchesDelivery;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "rating":
            return b.rating - a.rating;

          case "distance":
            return parseFloat(a.distance) - parseFloat(b.distance);

          case "delivery":
            return parseInt(a.delivery) - parseInt(b.delivery);

          case "az":
            return a.name.localeCompare(b.name);

          case "za":
            return b.name.localeCompare(a.name);

          default:
            return 0;
        }
      });
  }, [search, selectedCategories, minRating, deliveryTime, sortBy]);

  const toggleCategory = (category) => {
    setSelectedCategories((current) => current.includes(category)
      ? current.filter((item) => item !== category)
      : [...current, category]);
  };

  return (
    <section className="min-h-screen bg-muted">
      <Container className="py-10">
        {/* Heading */}
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">
          Explore
        </p>

        <h1 className="mt-2 text-5xl font-extrabold tracking-tight text-foreground">
          Nearby Stores
        </h1>

        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Discover local grocery stores, restaurants, pharmacies,
          shopping outlets and much more.
        </p>

        {/* Search */}
        <StoreSearch
          search={search}
          setSearch={setSearch}
        />

        {/* Filters */}
        <StoreFilters
          selectedCategories={selectedCategories}
          onToggleCategory={toggleCategory}
          onClearCategories={() => setSelectedCategories([])}
        />

        {/* Toolbar */}
        <StoreToolbar
          sortBy={sortBy}
          setSortBy={setSortBy}
          totalStores={filteredStores.length}
          onOpenFilters={() => setMobileFiltersOpen(true)}
        />

        <div className="mt-8 flex flex-col gap-8 lg:flex-row">
          <FilterSidebar
            open={mobileFiltersOpen}
            onClose={() => setMobileFiltersOpen(false)}
            categories={storeCategories}
            selectedCategories={selectedCategories}
            onToggleCategory={toggleCategory}
            minRating={minRating}
            onMinRatingChange={setMinRating}
            deliveryOptions={DELIVERY_OPTIONS}
            selectedDelivery={deliveryTime}
            onDeliveryChange={setDeliveryTime}
            onClear={handleClearFilters}
            resultCount={filteredStores.length}
          />

          <div className="flex-1">
            {/* Cards */}
            {loading ? (
              <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <StoreCardSkeleton key={index} />
                ))}
              </div>
            ) : filteredStores.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title="No stores found"
                description="Try adjusting your search or filters to find what you're looking for."
                action={
                  <Button onClick={handleClearFilters} className="rounded-xl px-6 py-5">
                    Clear all filters
                  </Button>
                }
              />
            ) : (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
                className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
              >
                {filteredStores.map((store) => (
                  <motion.div
                    key={store.id}
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                  >
                    <StoreCard store={store} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Stores;
