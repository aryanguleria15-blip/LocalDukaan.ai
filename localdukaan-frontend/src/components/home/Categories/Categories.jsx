import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Container from "@/components/common/Container";
import CategoryCard from "./CategoryCard";
import { categories } from "./categoriesData";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const Categories = () => {
  return (
    <section className="bg-background py-24">
      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Categories
          </span>

          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground">
            Browse everything near you
          </h2>

          <p className="mt-4 text-muted-foreground">
            Discover groceries, restaurants, pharmacies, shopping, services
            and much more from nearby trusted local businesses.
          </p>
        </div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {categories.map((category) => (
            <motion.div key={category.title} variants={item}>
              <Link to={`/products?category=${category.title}`}>
                <CategoryCard {...category} />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default Categories;
