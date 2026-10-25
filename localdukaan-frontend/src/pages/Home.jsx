
import { motion, useReducedMotion } from "framer-motion";

import Hero from "@/components/home/Hero/Hero";
import Categories from "@/components/home/Categories/Categories";
import FeaturedStores from "@/components/home/FeaturedStores";
import PromoBanners from "@/components/home/PromoBanners";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import AIHighlight from "@/components/home/AIHighlight";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";
import CommerceDiscovery from "@/components/home/CommerceDiscovery/CommerceDiscovery";

const sections = [
  { id: "categories", Component: Categories },
  { id: "featured-stores", Component: FeaturedStores },
  { id: "promo-banners", Component: PromoBanners },
  { id: "featured-products", Component: FeaturedProducts },
  { id: "commerce-discovery", Component: CommerceDiscovery },
  { id: "ai-highlight", Component: AIHighlight },
  { id: "why-choose-us", Component: WhyChooseUs },
  { id: "testimonials", Component: Testimonials },
  { id: "newsletter", Component: Newsletter },
];

const Home = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="overflow-x-clip">
      {/* Hero */}
      <motion.section
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <Hero />
      </motion.section>

      {/* Remaining homepage sections */}
      {sections.map(({ id, Component }) => (
        <motion.section
          key={id}
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 24 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
            ease: "easeOut",
          }}
        >
          <Component />
        </motion.section>
      ))}
    </main>
  );
};

export default Home;
