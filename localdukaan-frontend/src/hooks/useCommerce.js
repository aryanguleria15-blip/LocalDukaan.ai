import { createContext, createElement, useContext, useEffect, useMemo, useState } from "react";

const CommerceContext = createContext(null);
const CART_KEY = "localdukaan-cart";
const WISHLIST_KEY = "localdukaan-wishlist";
const PREMIUM_KEY = "localdukaan-premium";
const VOUCHERS_KEY = "localdukaan-vouchers";
const RECENT_KEY = "localdukaan-recently-viewed";
const read = (key, fallback) => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch { return fallback; } };

const makeVoucher = (orderId) => {
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 30);
  const code = `LD${Math.random().toString(36).slice(2, 6).toUpperCase()}${String(orderId).slice(-2)}`;
  return { id: `${orderId}-${code}`, code, type: "flat", amount: 100, label: "₹100 OFF", minOrder: 499, expiresAt: expiresAt.toISOString(), status: "available", createdAt: new Date().toISOString() };
};

export const CommerceProvider = ({ children }) => {
  const [cart, setCart] = useState(() => read(CART_KEY, []));
  const [wishlist, setWishlist] = useState(() => read(WISHLIST_KEY, []));
  const [isPremium, setIsPremium] = useState(() => read(PREMIUM_KEY, false));
  const [vouchers, setVouchers] = useState(() => read(VOUCHERS_KEY, []));
  const [recentlyViewed, setRecentlyViewed] = useState(() => read(RECENT_KEY, []));
  useEffect(() => localStorage.setItem(CART_KEY, JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem(PREMIUM_KEY, JSON.stringify(isPremium)), [isPremium]);
  useEffect(() => localStorage.setItem(VOUCHERS_KEY, JSON.stringify(vouchers)), [vouchers]);
  useEffect(() => localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyViewed)), [recentlyViewed]);
  const value = useMemo(() => ({
    cart, wishlist, isPremium, vouchers, recentlyViewed,
    cartCount: cart.reduce((total, item) => total + item.quantity, 0),
    wishlistCount: wishlist.length,
    addToCart: (product, quantity = 1) => setCart((items) => { const existing = items.find((item) => item.id === product.id); return existing ? items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item) : [...items, { ...product, quantity }]; }),
    updateQuantity: (id, quantity) => setCart((items) => items.map((item) => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item)),
    removeFromCart: (id) => setCart((items) => items.filter((item) => item.id !== id)),
    clearCart: () => setCart([]),
    toggleWishlist: (product) => setWishlist((items) => items.some((item) => item.id === product.id) ? items.filter((item) => item.id !== product.id) : [...items, product]),
    isWishlisted: (id) => wishlist.some((item) => item.id === id),
    activatePremium: () => setIsPremium(true),
    addRecentlyViewed: (product) => setRecentlyViewed((items) => [product, ...items.filter((item) => item.id !== product.id)].slice(0, 8)),
    completeOrder: (orderId) => { const voucher = makeVoucher(orderId); setVouchers((items) => [voucher, ...items]); setCart([]); return voucher; },
    redeemVoucher: (code) => setVouchers((items) => items.map((voucher) => voucher.code === code ? { ...voucher, status: "used" } : voucher)),
  }), [cart, wishlist, isPremium, vouchers, recentlyViewed]);
  return createElement(CommerceContext.Provider, { value }, children);
};

export const useCommerce = () => {
  const context = useContext(CommerceContext);
  if (!context) throw new Error("useCommerce must be used inside CommerceProvider");
  return context;
};
