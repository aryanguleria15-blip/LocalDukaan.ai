import { motion } from "framer-motion";
import { ArrowRight, Store, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: {
    duration: 0.6,
    delay,
    ease: [0.16, 1, 0.3, 1],
  },
});

const CTA = () => {
  return (
    <section className="relative overflow-hidden py-28">

      {/* Background Glow */}

      <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-yellow-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">

        <motion.div
          {...fadeUp()}
          className="overflow-hidden rounded-[40px] border border-border bg-gradient-ai p-12 text-center shadow-lifted lg:p-20"
        >

          {/* Floating Icons */}

          <Store className="absolute left-10 top-10 h-16 w-16 text-white/10" />
          <MessageCircle className="absolute bottom-10 right-10 h-20 w-20 text-white/10" />

          <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
            Join LocalDukaan.ai Today
          </span>

          <h2 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-bold leading-tight text-white lg:text-6xl">
            Empower Your Local Business
            <br />
            With AI & Smart Commerce
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/80">
            Connect with thousands of customers, grow your business,
            and experience the future of hyperlocal commerce with
            LocalDukaan.ai.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <Button
              asChild
              size="lg"
              className="rounded-xl bg-white px-8 py-6 text-base font-semibold text-primary transition-all duration-300 hover:-translate-y-1"
            >
              <Link to="/become-a-seller">
                Become a Seller
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-xl border-white/30 bg-white/10 px-8 py-6 text-base font-semibold text-white backdrop-blur transition-all duration-300 hover:bg-white/20"
            >
              <Link to="/shop">
                Explore Marketplace
              </Link>
            </Button>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default CTA;