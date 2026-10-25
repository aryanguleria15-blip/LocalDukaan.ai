import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { SlidersHorizontal, PackageSearch } from "lucide-react";

import products, { getMaxProductPrice } from "./productsData";
import { categories as categoryDefs } from "@/components/home/Categories/categoriesData";
import SearchBar from "@/components/common/SearchBar";
import SortDropdown from "@/components/common/SortDropdown";
import FilterSidebar from "@/components/common/FilterSidebar";
import ProductCard from "@/components/common/ProductCard";
import ProductCardSkeleton from "@/components/common/ProductCardSkeleton";
import EmptyState from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";

import Container from "@/components/common/Container";

const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "az", label: "Name: A → Z" },
];

const categoryNames = categoryDefs.map((category) => category.title);
const maxPrice = getMaxProductPrice();

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");
  const queryFromUrl = searchParams.get("q") || searchParams.get("search") || "";

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(queryFromUrl);
  const [sortBy, setSortBy] = useState("relevance");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [selectedCategories, setSelectedCategories] = useState(
    categoryFromUrl ? [categoryFromUrl] : []
  );
  const [priceValue, setPriceValue] = useState(maxPrice);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);

  // Sync state when URL params change
  useEffect(() => {
    const q = searchParams.get("q") || searchParams.get("search") || "";
    setSearch(q);
    const cat = searchParams.get("category");
    if (cat) setSelectedCategories([cat]);
  }, [searchParams]);

  // Simulate a network fetch so the skeleton state has a purpose.
  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timeout);
  }, []);

  // Keep the ?category= URL param in sync with the sidebar selection
  useEffect(() => {
    const currentQ = searchParams.get("q") || searchParams.get("search");
    const newParams = {};
    if (currentQ) newParams.q = currentQ;
    if (selectedCategories.length === 1) {
      newParams.category = selectedCategories[0];
    }
    setSearchParams(newParams, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategories]);

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((item) => item !== category) : [...prev, category]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setPriceValue(maxPrice);
    setMinRating(0);
    setInStockOnly(false);
  };

  const filteredProducts = useMemo(() => {
    const result = products
      .filter((product) => {
        const matchesSearch =
          product.name.toLowerCase().includes(search.toLowerCase()) ||
          product.category.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
          selectedCategories.length === 0 || selectedCategories.includes(product.category);

        const matchesPrice = product.price <= priceValue;
        const matchesRating = product.rating >= minRating;
        const matchesStock = !inStockOnly || product.stock !== false;

        return matchesSearch && matchesCategory && matchesPrice && matchesRating && matchesStock;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "price-asc":
            return a.price - b.price;
          case "price-desc":
            return b.price - a.price;
          case "rating":
            return b.rating - a.rating;
          case "az":
            return a.name.localeCompare(b.name);
          default:
            return 0;
        }
      });

    return result;
  }, [search, selectedCategories, priceValue, minRating, inStockOnly, sortBy]);

  return (
    <section className="min-h-screen bg-muted">
      <Container className="py-10">
        {/* Heading */}
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Shop</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          All Products
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Browse groceries, food and more from every nearby store, all in one place.
        </p>

        <div className="mt-8">
          <SearchBar value={search} onChange={setSearch} placeholder="Search products..." />
        </div>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row">
          <FilterSidebar
            open={mobileFiltersOpen}
            onClose={() => setMobileFiltersOpen(false)}
            categories={categoryNames}
            selectedCategories={selectedCategories}
            onToggleCategory={toggleCategory}
            maxPrice={maxPrice}
            priceValue={priceValue}
            onPriceChange={setPriceValue}
            minRating={minRating}
            onMinRatingChange={setMinRating}
            inStockOnly={inStockOnly}
            onInStockChange={setInStockOnly}
            onClear={handleClearFilters}
            resultCount={filteredProducts.length}
          />

          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-muted-foreground">
                Showing{" "}
                <span className="font-semibold text-foreground">{filteredProducts.length}</span>{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
              </p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 shadow-card transition-all duration-300 hover:border-primary hover:text-primary lg:hidden"
                >
                  <SlidersHorizontal size={18} />
                  <span className="font-medium">Filters</span>
                </button>

                <SortDropdown value={sortBy} onChange={setSortBy} options={SORT_OPTIONS} />
              </div>
            </div>

            {/* Grid */}
            <div className="mt-8">
              {loading ? (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <ProductCardSkeleton key={index} />
                  ))}
                </div>
              ) : filteredProducts.length === 0 ? (
                <EmptyState
                  icon={PackageSearch}
                  title="No products found"
                  description="Try adjusting your filters or searching for something else."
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
                  variants={{
                    visible: { transition: { staggerChildren: 0.05 } },
                  }}
                  className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      variants={{
                        hidden: { opacity: 0, y: 16 },
                        visible: { opacity: 1, y: 0 },
                      }}
                    >
                      <ProductCard product={product} showStore />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Products;
