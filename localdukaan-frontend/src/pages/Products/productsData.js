import stores from "../Stores/storesData";

/**
 * Flattens every product across every store into a single list,
 * enriching each product with its parent store's info. This reuses
 * the existing storesData as the single source of truth instead of
 * introducing new dummy data.
 */
const products = stores.flatMap((store) =>
  store.products.map((product) => ({
    ...product,
    category: store.category,
    storeId: store.id,
    storeName: store.name,
    storeDistance: store.distance,
    storeDelivery: store.delivery,
  }))
);

export const getProductById = (id) =>
  products.find((product) => product.id === Number(id));

export const getRelatedProducts = (product, limit = 4) =>
  products
    .filter((item) => item.storeId === product.storeId && item.id !== product.id)
    .slice(0, limit);

export const getMaxProductPrice = () =>
  products.reduce((max, product) => Math.max(max, product.price), 0);

export default products;
