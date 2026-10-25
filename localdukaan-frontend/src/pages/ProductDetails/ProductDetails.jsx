import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, ShoppingCart, Heart, Store, Clock3, PackageX, Sparkles } from "lucide-react";
import toast from "react-hot-toast";

import { getProductById, getRelatedProducts } from "../Products/productsData";
import Breadcrumb from "@/components/common/Breadcrumb";
import ProductCard from "@/components/common/ProductCard";
import { productImageFallback } from "@/lib/productImageFallback";
import EmptyState from "@/components/common/EmptyState";
import QuantitySelector from "@/components/common/QuantitySelector";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getProductImageVariantStyle } from "@/lib/productImageVariant";
import { useCommerce } from "@/hooks/useCommerce";

import Container from "@/components/common/Container";

const ProductDetails = () => {
  const { id } = useParams();
  const product = getProductById(id);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleWishlist, isWishlisted, addRecentlyViewed } = useCommerce();
  const lastViewedId = useRef(null);

  useEffect(() => {
    if (product && lastViewedId.current !== product.id) {
      lastViewedId.current = product.id;
      addRecentlyViewed(product);
    }
  }, [product, addRecentlyViewed]);

  if (!product) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-6">
        <EmptyState
          icon={PackageX}
          title="Product not found"
          description="This product may have been removed or the link is incorrect."
          action={
            <Button render={<Link to="/products" />} className="rounded-xl px-6 py-5">
              Browse all products
            </Button>
          }
        />
      </section>
    );
  }

  const inStock = product.stock !== false;
  const wishlisted = isWishlisted(product.id);
  const related = getRelatedProducts(product);

  const handleAddToCart = () => {
    if (!inStock) return;
    addToCart(product, quantity);
    toast.success(`${quantity} × ${product.name} added to cart`);
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    toast.success(wishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <section className="min-h-screen bg-muted">
      <Container className="py-8">
        <Breadcrumb
          items={[
            { label: "Products", to: "/products" },
            { label: product.category, to: `/products?category=${product.category}` },
            { label: product.name },
          ]}
        />

        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-soft"
          >
            <img
              src={product.image}
              alt={product.name}
              decoding="async"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = productImageFallback(product.category);
              }}
              className="h-80 w-full object-contain p-4 sm:h-[420px]"
              style={getProductImageVariantStyle(product.imageVariant)}
            />
            {!inStock && (
              <div className="absolute inset-0 flex items-center justify-center bg-card/70 backdrop-blur-[1px]">
                <span className="rounded-full bg-ink/80 px-4 py-1.5 text-sm font-semibold text-white">
                  Out of Stock
                </span>
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
          >
            <Link
              to={`/store/${product.storeId}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <Store size={15} />
              {product.storeName}
            </Link>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-muted-foreground">
              <span className="flex items-center gap-1.5 rounded-xl bg-marigold-light/20 px-3 py-1.5 font-semibold text-foreground">
                <Star size={16} className="fill-marigold-light text-marigold-light" />
                {product.rating}
              </span>
              <span>{product.unit}</span>
              <span className="flex items-center gap-1.5">
                <Clock3 size={16} />
                {product.storeDelivery} delivery
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-end gap-3">
              <p className="font-display text-4xl font-medium text-gradient-marigold">₹{product.price}</p>
              {product.originalPrice > product.price && <p className="pb-1 text-lg text-muted-foreground line-through">₹{product.originalPrice}</p>}
              {product.discount > 0 && <span className="mb-1 rounded-full bg-jade/10 px-2.5 py-1 text-xs font-bold text-jade">{product.discount}% OFF</span>}
            </div>
            {product.originalPrice > product.price && <p className="mt-2 text-sm font-medium text-jade">MRP ₹{product.originalPrice} · You save ₹{product.originalPrice - product.price}</p>}
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-violet/20 bg-violet/10 px-3 py-2 text-sm text-violet">
              <Sparkles size={15} /> <span className="font-semibold">94% AI Match</span><span className="text-muted-foreground">— complements your local picks</span>
            </div>

            <p
              className={cn(
                "mt-2 text-sm font-medium",
                inStock ? "text-jade" : "text-destructive"
              )}
            >
              {inStock ? "In stock and ready to deliver" : "Currently unavailable"}
            </p>

            {/* Quantity */}
            <div className="mt-8 flex items-center gap-4">
              <span className="font-medium text-foreground">Quantity</span>
              <QuantitySelector quantity={quantity} onChange={setQuantity} />
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                onClick={handleAddToCart}
                disabled={!inStock}
                size="lg"
                className="flex-1 rounded-xl px-8 py-6 text-base font-semibold"
              >
                <ShoppingCart size={18} />
                {inStock ? "Add to Cart" : "Unavailable"}
              </Button>

              <Button
                onClick={handleWishlist}
                size="lg"
                variant="outline"
                aria-pressed={wishlisted}
                className={cn(
                  "rounded-xl border-border px-6 py-6",
                  wishlisted && "border-destructive/40 bg-destructive/10 text-destructive"
                )}
              >
                <Heart size={18} className={cn(wishlisted && "fill-destructive")} />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-foreground">More from {product.storeName}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};

export default ProductDetails;
