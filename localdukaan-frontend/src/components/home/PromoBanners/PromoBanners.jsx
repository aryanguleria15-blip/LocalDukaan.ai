import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";

const banners = [
  {
    title: "Groceries in 10 minutes",
    description: "Fresh produce, dairy & essentials from stores next door.",
    cta: "Shop groceries",
    to: "/products?category=Grocery",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200",
    tone: "from-jade/90",
  },
  {
    title: "Hot food, delivered fast",
    description: "Order from the most-loved restaurants around you.",
    cta: "Order food",
    to: "/products?category=Food",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200",
    tone: "from-marigold/90",
  },
];

const PromoBanners = () => {
  return (
    <section className="bg-background pb-24">
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          {banners.map((banner, index) => (
            <motion.div
              key={banner.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="group interactive-lift relative h-72 overflow-hidden rounded-3xl border border-border shadow-card sm:h-80"
            >
              <img
                src={banner.image}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${banner.tone} via-ink/30 to-transparent`} />

              <div className="relative flex h-full flex-col justify-end p-8">
                <h3 className="font-display text-3xl font-medium text-white">{banner.title}</h3>
                <p className="mt-2 max-w-xs text-sm text-white/85">{banner.description}</p>

                <Link
                  to={banner.to}
                  className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-ink shadow-lifted transition-all duration-300 hover:-translate-y-0.5"
                >
                  {banner.cta}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PromoBanners;
