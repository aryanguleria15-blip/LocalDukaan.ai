import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Trash2, ShoppingCart, Star } from "lucide-react";
import toast from "react-hot-toast";

import EmptyState from "@/components/common/EmptyState";
import { productImageFallback } from "@/lib/productImageFallback";
import { getProductImageVariantStyle } from "@/lib/productImageVariant";
import { Button } from "@/components/ui/button";
import { useCommerce } from "@/hooks/useCommerce";

// Local UI-only seed — mirrors what a user might have wishlisted.

import Container from "@/components/common/Container";

const Wishlist = () => {
  const { wishlist: items, toggleWishlist, addToCart } = useCommerce();

  const removeItem = (id) => {
    const item = items.find((wishItem) => wishItem.id === id);
    if (item) toggleWishlist(item);
    if (item) toast(`${item.name} removed from wishlist`);
  };

  const moveToCart = (id) => {
    const item = items.find((wishItem) => wishItem.id === id);
    if (!item) return;
    toggleWishlist(item);
    addToCart(item);
    toast.success(`${item.name} moved to cart`);
  };

  if (items.length === 0) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-6">
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save products you love here so you never lose track of them."
          action={
            <Button render={<Link to="/products" />} className="rounded-xl px-6 py-5">
              Discover Products
            </Button>
          }
        />
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-muted">
      <Container className="py-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Saved Items</p>
        <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">Your Wishlist</h1>
        <p className="mt-2 text-muted-foreground">
          {items.length} {items.length === 1 ? "item" : "items"} saved
        </p>

        <motion.div
          layout
          className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
              >
                <div className="relative h-48 overflow-hidden bg-muted">
                  <Link to={`/products/${item.id}`}>
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = productImageFallback(item.category);
                      }}
                      className="h-full w-full object-contain p-2 transition-transform duration-500 hover:scale-105"
                      style={getProductImageVariantStyle(item.imageVariant)}
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name} from wishlist`}
                    className="absolute right-3 top-3 rounded-full bg-card/90 p-2 shadow-card backdrop-blur transition hover:scale-110 hover:text-destructive"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <Link to={`/products/${item.id}`} className="font-semibold text-foreground hover:text-primary">
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.storeName} · {item.unit}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-3">
                    <span className="text-lg font-bold text-primary">₹{item.price}</span>
                    <span className="flex items-center gap-1 text-sm font-medium text-muted-foreground">
                      <Star size={14} className="fill-marigold-light text-marigold-light" />
                      {item.rating}
                    </span>
                  </div>

                  <Button
                    onClick={() => moveToCart(item.id)}
                    className="mt-3 w-full rounded-xl text-sm font-semibold"
                  >
                    <ShoppingCart size={16} />
                    Move to Cart
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
};

export default Wishlist;
