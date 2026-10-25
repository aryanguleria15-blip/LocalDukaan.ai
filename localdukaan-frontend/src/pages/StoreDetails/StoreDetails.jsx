import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Star,
  MapPin,
  Clock3,
  Phone,
  Heart,
  PackageX,
} from "lucide-react";

import stores from "../Stores/storesData";
import Breadcrumb from "@/components/common/Breadcrumb";
import ProductCard from "@/components/common/ProductCard";
import EmptyState from "@/components/common/EmptyState";
import { cn } from "@/lib/utils";

import Container from "@/components/common/Container";

const StoreDetails = () => {
  const { id } = useParams();
  const [saved, setSaved] = useState(false);

  const store = stores.find((item) => item.id === Number(id));

  if (!store) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center px-6">
        <EmptyState
          icon={PackageX}
          title="Store not found"
          description="This store may have closed or the link is incorrect."
          action={
            <Link
              to="/stores"
              className="rounded-xl bg-gradient-marigold px-6 py-3 font-semibold text-white shadow-glow-marigold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lifted"
            >
              Browse all stores
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-muted">
      {/* Hero */}
      <div className="relative h-64 sm:h-80">
        <img
          src={store.image}
          alt={store.name}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-ink/40" />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
          <Link
            to="/stores"
            className="flex items-center gap-2 rounded-xl bg-card px-4 py-2 font-medium shadow-card transition hover:-translate-y-0.5"
          >
            <ArrowLeft size={18} />
            Back
          </Link>

          <button
            type="button"
            onClick={() => setSaved((prev) => !prev)}
            aria-pressed={saved}
            aria-label={saved ? "Remove store from wishlist" : "Save store to wishlist"}
            className="rounded-xl bg-card/90 p-2.5 shadow-card backdrop-blur transition hover:scale-110"
          >
            <Heart size={20} className={cn(saved ? "fill-destructive text-destructive" : "text-muted-foreground")} />
          </button>
        </div>
      </div>

      {/* Store Info */}
      <Container className="-mt-16 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="rounded-3xl bg-card p-6 shadow-lifted sm:p-8"
        >
        <Breadcrumb items={[{ label: "Stores", to: "/stores" }, { label: store.name }]} />

        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:justify-between">

          <div>
            <h1 className="text-3xl font-bold sm:text-5xl">
              {store.name}
            </h1>

            <p className="mt-3 text-lg text-muted-foreground">
              {store.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-4 text-muted-foreground sm:gap-6">

              <span className="flex items-center gap-2">
                <Star className="text-marigold-light" size={18} />
                {store.rating}
                <span className="text-sm text-muted-foreground">({store.reviews})</span>
              </span>

              <span className="flex items-center gap-2">
                <MapPin size={18} />
                {store.distance}
              </span>

              <span className="flex items-center gap-2">
                <Clock3 size={18} />
                {store.delivery}
              </span>

              <span className="flex items-center gap-2">
                <Phone size={18} />
                {store.phone}
              </span>

            </div>

            <p className="mt-4 text-muted-foreground">
              {store.address}
            </p>
          </div>

          <div className="flex h-fit shrink-0 flex-col items-start gap-1 rounded-2xl bg-jade/15 px-6 py-5 text-left lg:items-center lg:text-center">
            <h3 className="font-bold text-jade">
              {store.status}
            </h3>

            <p className="text-sm text-muted-foreground">
              {store.openingHours}
            </p>
          </div>

        </div>

        {/* Offers */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold">
            Today's Offers
          </h2>

          <div className="mt-5 flex flex-wrap gap-4">
            {store.offers.map((offer, index) => (
              <div
                key={index}
                className="rounded-xl bg-primary/15 px-5 py-3 font-medium text-primary"
              >
                {offer}
              </div>
            ))}
          </div>
        </div>

        {/* Products */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold">
            Products
          </h2>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
            className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
          >
            {store.products.map((product) => (
              <motion.div
                key={product.id}
                variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
              >
                <ProductCard product={{ ...product, id: product.id, storeName: store.name }} />
              </motion.div>
            ))}
          </motion.div>
        </div>

        </motion.div>
      </Container>
    </section>
  );
};

export default StoreDetails;
