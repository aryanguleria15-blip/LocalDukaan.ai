import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Compass, Home, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import Container from "@/components/common/Container";

const NotFound = () => {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-background bg-gradient-warm-surface">
      <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-marigold/20 blur-3xl" />
      <div className="absolute right-[-100px] bottom-[-80px] h-72 w-72 rounded-full bg-violet/20 blur-3xl" />

      <Container className="relative flex flex-col items-center py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-marigold text-white shadow-glow-marigold"
        >
          <Compass size={36} aria-hidden="true" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="mt-8 font-display text-8xl font-medium tracking-tight text-gradient-marigold"
        >
          404
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="mt-4 text-3xl font-bold text-foreground sm:text-4xl"
        >
          This street doesn't exist on our map.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="mt-4 max-w-md text-lg text-muted-foreground"
        >
          The page you're looking for may have moved, or isn't live yet.
          Let's get you back to shopping nearby.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            render={<Link to="/" />}
            size="lg"
            className="rounded-xl bg-gradient-marigold px-8 py-6 text-base font-semibold text-white shadow-glow-marigold hover:shadow-lifted"
          >
            <Home size={18} />
            Back to Home
          </Button>

          <Button
            render={<Link to="/stores" />}
            size="lg"
            variant="outline"
            className="rounded-xl border-border px-8 py-6 text-base font-semibold"
          >
            <Store size={18} />
            Browse Stores
          </Button>
        </motion.div>
      </Container>
    </section>
  );
};

export default NotFound;
