import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Heart, ShoppingBag, ArrowRight, Store, Crown, Sparkles } from "lucide-react";
import toast from "react-hot-toast";

import { FREE_DELIVERY_THRESHOLD, DELIVERY_FEE, TAX_RATE } from "./cartData";
import QuantitySelector from "@/components/common/QuantitySelector";
import PriceSummary from "@/components/common/PriceSummary";
import CouponCard from "@/components/common/CouponCard";
import Container from "@/components/common/Container";
import EmptyState from "@/components/common/EmptyState";
import { productImageFallback } from "@/lib/productImageFallback";
import { getProductImageVariantStyle } from "@/lib/productImageVariant";
import { Button } from "@/components/ui/button";
import { useCommerce } from "@/hooks/useCommerce";
import SmartBasket from "@/components/commerce/SmartBasket";

const Cart = () => {
  const { cart: cartItems, updateQuantity: updateCartQuantity, removeFromCart, addToCart, isPremium, activatePremium, vouchers } = useCommerce();
  const [savedItems, setSavedItems] = useState([]);
  const [discount, setDiscount] = useState(0);

  const updateQuantity = (id, quantity) => {
    updateCartQuantity(id, quantity);
  };

  const removeItem = (id) => {
    const item = cartItems.find((cartItem) => cartItem.id === id);
    removeFromCart(id);
    if (item) toast(`${item.name} removed from cart`);
  };

  const saveForLater = (id) => {
    const item = cartItems.find((cartItem) => cartItem.id === id);
    if (!item) return;
    removeFromCart(id);
    setSavedItems((prev) => [...prev, item]);
  };

  const moveToCart = (id) => {
    const item = savedItems.find((savedItem) => savedItem.id === id);
    if (!item) return;
    setSavedItems((prev) => prev.filter((savedItem) => savedItem.id !== id));
    addToCart(item, item.quantity || 1);
    toast.success(`${item.name} moved to cart`);
  };

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );
  const deliveryFee = cartItems.length === 0 || isPremium || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const tax = Math.round(subtotal * TAX_RATE);

  if (cartItems.length === 0 && savedItems.length === 0) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-3xl items-center px-6">
        <EmptyState
          icon={ShoppingBag}
          title="Your local basket is waiting."
          description="Groceries, food, shopping and services — bring your day together in one cart."
          action={
            <div className="flex flex-wrap justify-center gap-3"><Button render={<Link to="/products?category=Grocery" />} className="rounded-xl px-5 py-5">Explore Grocery</Button><Button render={<Link to="/products?category=Food" />} variant="outline" className="rounded-xl px-5 py-5">Explore Food</Button><Button render={<Link to="/stores" />} variant="outline" className="rounded-xl px-5 py-5">Explore Stores</Button></div>
          }
        />
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-muted">
      <Container className="py-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Checkout</p>
        <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">Your Cart</h1>
        <p className="mt-2 text-muted-foreground">
          One Cart. Multiple Local Needs. {cartItems.length} {cartItems.length === 1 ? "item" : "items"} ready to go.
        </p>

        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-violet/20 bg-gradient-to-r from-violet/15 via-card to-card p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet text-white"><Crown size={18} /></span><div><p className="font-bold text-foreground">LocalDukaan Premium</p><p className="text-sm text-muted-foreground">{isPremium ? "Free delivery is active across your local cart." : "One membership. Everything local. Free delivery for ₹99/month."}</p></div></div>
          {isPremium ? <span className="inline-flex items-center gap-1 self-start rounded-full bg-jade/10 px-3 py-1.5 text-sm font-bold text-jade sm:self-auto"><Sparkles size={14} /> Premium active</span> : <Button onClick={() => { activatePremium(); toast.success("Premium activated — delivery is now free"); }} className="rounded-xl bg-violet text-white hover:bg-violet/90">Get Premium</Button>}
        </div>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row">
          <div className="flex-1 space-y-4">
            <AnimatePresence initial={false}>
              {Object.entries(cartItems.reduce((groups, item) => {
                const key = item.storeName || item.store || "Local Store";
                groups[key] = [...(groups[key] || []), item];
                return groups;
              }, {})).map(([storeName, storeItems]) => (
                <div key={storeName} className="space-y-3">
                  <div className="flex items-center justify-between px-1 pt-2"><span className="text-xs font-bold uppercase tracking-wider text-primary">{storeName}</span><span className="text-xs text-muted-foreground">{storeItems.length} local {storeItems.length === 1 ? "pick" : "picks"}</span></div>
                  {storeItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft sm:flex-row sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = productImageFallback(item.category);
                    }}
                    className="h-24 w-24 shrink-0 self-center rounded-xl object-contain p-1 sm:self-auto"
                    style={getProductImageVariantStyle(item.imageVariant)}
                  />

                  <div className="flex-1">
                    <Link
                      to={`/store/${item.storeId}`}
                      className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <Store size={12} />
                      {item.storeName}
                    </Link>
                    <Link to={`/products/${item.id}`} className="mt-0.5 block font-semibold text-foreground hover:text-primary">
                      {item.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">{item.unit}</p>
                    <p className="mt-1 font-bold text-primary">₹{item.price}</p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <QuantitySelector
                      quantity={item.quantity}
                      onChange={(next) => updateQuantity(item.id, next)}
                      size="sm"
                    />

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => saveForLater(item.id)}
                        className="flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                      >
                        <Heart size={13} />
                        Save for later
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  </motion.div>
                  ))}
                </div>
              ))}
            </AnimatePresence>

            <SmartBasket />

            {cartItems.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center text-muted-foreground">
                Your cart is empty. Move something back from "Saved for later", or{" "}
                <Link to="/products" className="font-medium text-primary hover:underline">
                  keep shopping
                </Link>
                .
              </div>
            )}

            {/* Saved for later */}
            {savedItems.length > 0 && (
              <div className="pt-6">
                <h2 className="text-lg font-bold text-foreground">Saved for later</h2>
                <div className="mt-4 space-y-4">
                  {savedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft"
                    >
                      <img
                      src={item.image}
                      alt={item.name}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = productImageFallback(item.category);
                      }}
                        className="h-16 w-16 shrink-0 rounded-xl object-contain p-1"
                        style={getProductImageVariantStyle(item.imageVariant)}
                      />
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{item.name}</p>
                        <p className="text-sm font-medium text-primary">₹{item.price}</p>
                      </div>
                      <Button
                        onClick={() => moveToCart(item.id)}
                        variant="outline"
                        className="rounded-xl border-border text-sm"
                      >
                        Move to Cart
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Summary */}
          {cartItems.length > 0 && (
            <div className="lg:w-96">
              <div className="sticky top-24 space-y-4">
                <PriceSummary
                  subtotal={subtotal}
                  discount={discount}
                  deliveryFee={deliveryFee}
                  tax={tax}
                  deliveryLabel={isPremium ? "FREE — Premium" : undefined}
                  footer={
                    <div className="space-y-3">
                      <Button
                        render={<Link to="/checkout" />}
                        size="lg"
                        className="w-full rounded-xl bg-gradient-marigold py-6 text-base font-semibold text-white shadow-glow-marigold hover:shadow-lifted"
                      >
                        Proceed to Checkout
                        <ArrowRight size={18} />
                      </Button>
                      <Button
                        render={<Link to="/products" />}
                        variant="outline"
                        className="w-full rounded-xl border-border py-5"
                      >
                        Continue Shopping
                      </Button>
                    </div>
                  }
                >
                  <CouponCard subtotal={subtotal} vouchers={vouchers} onApply={(value) => setDiscount(value)} />
                </PriceSummary>

                {deliveryFee > 0 && (
                  <p className="text-center text-xs text-muted-foreground">
                    Add ₹{FREE_DELIVERY_THRESHOLD - subtotal} more for free delivery
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

export default Cart;
