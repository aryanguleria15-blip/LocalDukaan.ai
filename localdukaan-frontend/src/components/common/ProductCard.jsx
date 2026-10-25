import { Link } from "react-router-dom";
import { Star, ShoppingCart, Heart, Zap, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";
import { useCommerce } from "@/hooks/useCommerce";
import { productImageFallback } from "@/lib/productImageFallback";
import { getProductImageVariantStyle } from "@/lib/productImageVariant";

/**
 * @param {object} props
 * @param {object} props.product - { id, name, unit, price, rating, image, stock, storeName? }
 * @param {boolean} [props.showStore] - show the parent store's name as a subtitle
 */
const ProductCard = ({ product, showStore = false }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useCommerce();
  const wishlisted = isWishlisted(product.id);
  const inStock = product.stock !== false;

  const handleAddToCart = (event) => {
    event.preventDefault();
    if (!inStock) return;
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  const handleToggleWishlist = (event) => {
    event.preventDefault();
    toggleWishlist(product);
    toast.success(wishlisted ? `Removed ${product.name} from wishlist` : `${product.name} added to wishlist`);
  };

  const storeDisplayName = product.storeName || product.store;

  return (
    <Link
      to={`/products/${product.id}`}
      className="interactive-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
    >
      <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-muted/30">
        <img
          src={product.image || productImageFallback(product.category)}
          alt={product.name}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = productImageFallback(product.category);
          }}
          className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
          style={getProductImageVariantStyle(product.imageVariant)}
        />

        {product.discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
            {product.discount}% OFF
          </span>
        )}

        {product.aiMatch && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-violet px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
            <Sparkles size={11} /> {product.aiMatch}% AI Match
          </span>
        )}

        {!inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/70 backdrop-blur-[1px]">
            <span className="rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-white">
              Out of Stock
            </span>
          </div>
        )}

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
          className="absolute right-3 top-3 rounded-full bg-card/90 p-2 shadow-soft backdrop-blur transition hover:scale-110"
        >
          <Heart
            size={16}
            className={cn(
              "transition-colors",
              wishlisted ? "fill-destructive text-destructive" : "text-muted-foreground"
            )}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        {showStore && storeDisplayName && (
          <span className="text-xs font-semibold text-primary/90 line-clamp-1">{storeDisplayName}</span>
        )}

        <h3 className="mt-0.5 line-clamp-1 font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
          {product.name}
        </h3>
        <p className="mt-1 text-xs font-medium text-muted-foreground">{product.unit}</p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-lg font-bold text-primary">₹{product.price}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice}</span>
            )}
          </div>
          <span className="flex items-center gap-1 text-xs font-semibold text-foreground bg-muted/60 px-2 py-0.5 rounded-md">
            <Star size={13} className="fill-marigold-light text-marigold-light" />
            {product.rating}
          </span>
        </div>

        {product.discount > 0 && product.originalPrice > product.price && (
          <p className="mt-1 text-[11px] font-medium text-jade">You save ₹{product.originalPrice - product.price}</p>
        )}

        <p className="mt-2 flex items-center gap-1 text-xs font-medium text-jade">
          <Zap size={12} /> {product.storeDelivery || "Delivery in 30 mins"}
        </p>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!inStock}
          className={cn(
            "mt-3 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all duration-300",
            inStock
              ? "bg-gradient-marigold text-white hover:shadow-glow-marigold active:scale-[0.98]"
              : "cursor-not-allowed bg-muted text-muted-foreground"
          )}
        >
          <ShoppingCart size={16} />
          {inStock ? "Add to Cart" : "Unavailable"}
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
