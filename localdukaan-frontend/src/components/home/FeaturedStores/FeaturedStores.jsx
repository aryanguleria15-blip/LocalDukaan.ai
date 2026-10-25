import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/common/Container";
import StoreCard from "@/pages/Stores/StoreCard";
import stores from "@/pages/Stores/storesData";

const FeaturedStores = () => {
  const featured = [...stores].sort((a, b) => b.rating - a.rating).slice(0, 4);

  return (
    <section className="bg-background py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-jade">
              Featured Stores
            </span>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground">
              Trusted shops, handpicked for you
            </h2>
            <p className="mt-4 text-muted-foreground">
              Every store on LocalDukaan is verified and rated by real
              customers in your neighbourhood.
            </p>
          </div>

          <Link
            to="/stores"
            className="group inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
          >
            View all stores
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {featured.map((store, index) => (
            <motion.div
              key={store.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <StoreCard store={store} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FeaturedStores;
