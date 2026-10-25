import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Container from "@/components/common/Container";
import ProductCard from "@/components/common/ProductCard";
import products from "@/pages/Products/productsData";

const FeaturedProducts = () => {
  const trackRef = useRef(null);
  const autoplayRef = useRef(null);
  const [autoplayPaused, setAutoplayPaused] = useState(false);

  const featured = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("[data-card]");
    const distance = card ? card.offsetWidth + 20 : 280;
    const isAtEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    if (direction > 0 && isAtEnd) {
      track.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  useEffect(() => {
    if (autoplayPaused) return undefined;
    autoplayRef.current = window.setInterval(() => scrollByCard(1), 4500);
    return () => window.clearInterval(autoplayRef.current);
  }, [autoplayPaused]);

  return (
    <section className="bg-muted/40 py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              Featured Products
            </span>
            <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground">
              Picked by our AI, loved by shoppers
            </h2>
            <p className="mt-4 text-muted-foreground">
              The highest-rated items from local stores near you, refreshed daily.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/products"
              className="hidden items-center gap-1.5 rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary sm:inline-flex"
            >
              View all products
              <ArrowUpRight size={16} />
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Scroll left"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Scroll right"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <motion.div
          ref={trackRef}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          onMouseEnter={() => setAutoplayPaused(true)}
          onMouseLeave={() => setAutoplayPaused(false)}
          onTouchStart={() => setAutoplayPaused(true)}
          onTouchEnd={() => setAutoplayPaused(false)}
          className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {featured.map((product) => (
            <div
              key={product.id}
              data-card
              className="w-[68%] shrink-0 snap-start sm:w-[42%] lg:w-[23%]"
            >
              <ProductCard product={product} showStore />
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default FeaturedProducts;
