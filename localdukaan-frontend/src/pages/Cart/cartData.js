import products from "../Products/productsData";

export const FREE_DELIVERY_THRESHOLD = 500;
export const DELIVERY_FEE = 40;
export const EXPRESS_DELIVERY_FEE = 79;
export const TAX_RATE = 0.05;

// Local UI-only seed — mirrors what a user might currently have in their
// cart. Both Cart.jsx and Checkout.jsx read from this single source so
// the two pages stay in sync without needing global state (per Phase 3
// rules: no Zustand/Redux/Context yet).
export const seedCart = () =>
  [
    { id: 101, quantity: 2 },
    { id: 103, quantity: 1 },
    { id: 201, quantity: 1 },
  ]
    .map(({ id, quantity }) => {
      const product = products.find((item) => item.id === id);
      return product ? { ...product, quantity } : null;
    })
    .filter(Boolean);
