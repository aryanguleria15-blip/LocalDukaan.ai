import { Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";

const AIProductCard = ({ product, match, onAdd, onWishlist }) => (
  <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
    <div className="flex gap-3 p-3">
      <img src={product.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-foreground">{product.name}</p>
        <p className="truncate text-xs text-muted-foreground">{product.storeName || product.store}</p>
        <div className="mt-1 flex items-center gap-2 text-xs"><span className="font-bold text-foreground">₹{product.price}</span><span className="text-muted-foreground line-through">₹{product.originalPrice}</span><span className="text-jade">{product.discount}% off</span></div>
        <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground"><span className="inline-flex items-center gap-0.5"><Star size={11} className="fill-marigold text-marigold" />{product.rating}</span><span>⚡ {product.storeDelivery || "Fast delivery"}</span>{match && <span className="font-semibold text-violet">✨ {match}% match</span>}</div>
      </div>
    </div>
    <div className="flex border-t border-border">
      <button type="button" onClick={() => onAdd(product)} className="flex flex-1 items-center justify-center gap-1.5 py-2.5 text-xs font-bold text-primary hover:bg-primary/5"><ShoppingCart size={14} /> Add</button>
      <button type="button" onClick={() => onWishlist(product)} aria-label={`Save ${product.name} to wishlist`} className="border-l border-border px-3 text-muted-foreground hover:text-destructive"><Heart size={14} /></button>
      <Link to={`/products/${product.id}`} className="border-l border-border px-3 py-2.5 text-xs font-bold text-violet hover:bg-violet/5">View</Link>
    </div>
  </article>
);
export default AIProductCard;
