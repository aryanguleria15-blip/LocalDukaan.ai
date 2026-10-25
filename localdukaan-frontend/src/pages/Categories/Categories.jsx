import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LayoutGrid } from "lucide-react";

import { categories } from "@/components/home/Categories/categoriesData";
import CategoryCard from "@/components/home/Categories/CategoryCard";
import SearchBar from "@/components/common/SearchBar";
import EmptyState from "@/components/common/EmptyState";
import Container from "@/components/common/Container";

const CategoriesPage = () => {
  const [search, setSearch] = useState("");

  const filteredCategories = useMemo(
    () =>
      categories.filter((category) =>
        category.title.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  return (
    <section className="min-h-screen bg-muted">
      <Container className="py-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Explore</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          All Categories
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Everything local, organized. Pick a category to see matching products near you.
        </p>

        <div className="mt-8 max-w-xl">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search categories..."
            showVoice={false}
            size="md"
          />
        </div>

        {filteredCategories.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              icon={LayoutGrid}
              title="No matching categories"
              description="Try a different search term."
            />
          </div>
        ) : (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {filteredCategories.map((category) => (
              <motion.div
                key={category.title}
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              >
                <Link to={`/products?category=${category.title}`} className="block h-full">
                  <CategoryCard {...category} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </Container>
    </section>
  );
};

export default CategoriesPage;
