import products from "@/pages/Products/productsData";
import stores from "@/pages/Stores/storesData";
import orders from "@/pages/Orders/ordersData";

const groceries = new Set(["Grocery", "Dairy", "Fruits & Vegetables", "Bakery", "Meat & Seafood"]);
const normalise = (value = "") => value.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
const moneyIn = (text) => {
  const match = normalise(text).match(/(?:rs|inr)?\s*(\d{2,5})\s*(?:ke|under|below|se kam|tak|budget)?/);
  return match ? Number(match[1]) : null;
};
const deliveryMinutes = (value = "") => Number(String(value).match(/\d+/)?.[0] || 999);
const matches = (product, query) => {
  const text = normalise(`${product.name} ${product.category} ${product.storeName || product.store}`);
  const q = normalise(query);
  const aliases = {
    grocery: "grocery dairy fruits vegetables bakery milk bread snacks",
    groceries: "grocery dairy fruits vegetables bakery milk bread snacks",
    headphones: "headphone earphone earbuds audio",
    pizza: "pizza food",
    gift: "gift flowers bakery chocolate beauty",
    birthday: "gift flowers bakery chocolate",
    milk: "milk dairy",
    bread: "bread bakery",
    fast: "",
    delivery: "",
  };
  const words = q.split(" ").filter((word) => word.length > 2 && !["under", "nearby", "chahiye", "dikhao", "wale", "products", "product", "best", "mujhe", "kya", "hai", "ke", "ka", "me", "mein", "fast", "delivery"].includes(word));
  return words.some((word) => text.includes(word) || (aliases[word] || "").split(" ").some((alias) => text.includes(alias)));
};

export const searchProducts = (query, { budget, fast = false, limit = 4 } = {}) =>
  products
    .filter((product) => product.stock !== false && (!budget || product.price <= budget) && (matches(product, query) || (!query && true)))
    .sort((a, b) => (fast ? deliveryMinutes(a.storeDelivery) - deliveryMinutes(b.storeDelivery) : b.rating - a.rating || a.price - b.price))
    .slice(0, limit);

const groceryBasket = (budget) => {
  const candidates = products
    .filter((product) => groceries.has(product.category) && product.stock !== false)
    .sort((a, b) => a.price - b.price);
  const terms = [["milk", "dairy"], ["bread", "bakery"], ["apple", "fruit"], ["snack", "grocery"]];
  const basket = [];
  terms.forEach((term) => {
    const item = candidates.find((product) => !basket.some((selected) => selected.id === product.id) && term.some((word) => normalise(`${product.name} ${product.category}`).includes(word)) && product.price + basket.reduce((sum, selected) => sum + selected.price, 0) <= budget);
    if (item) basket.push(item);
  });
  return basket;
};

// UI-independent mock adapter. Replace this with POST /api/ai/chat when backend AI is connected.
export const mockAIResponse = (message, context = {}) => {
  const query = normalise(message);
  const budget = moneyIn(message);
  const fast = /fast|jaldi|quick|express|minutes|mins/.test(query);
  const response = { text: "", products: [], stores: [], quickReplies: ["Find Products", "Find Stores", "Fast Delivery"] };

  if (/cart.*(kya|what|show)|mere cart/.test(query)) {
    const cart = context.cart || [];
    response.text = cart.length ? `Your cart has ${cart.reduce((sum, item) => sum + item.quantity, 0)} item(s), worth ₹${cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}.` : "Your cart is empty. I can help you find something local.";
    response.products = cart.slice(0, 4);
    response.quickReplies = ["Find Products", "Under ₹500", "Fast Delivery"];
    return response;
  }
  if (/wishlist|wish list/.test(query)) {
    if (/add|me add/.test(query) && context.lastProducts?.[0]) return { text: `${context.lastProducts[0].name} is ready to save to your wishlist.`, action: { type: "wishlist", product: context.lastProducts[0] }, quickReplies: ["Show wishlist", "Find Products"] };
    response.text = context.wishlist?.length ? `You have ${context.wishlist.length} saved item(s).` : "Your wishlist is empty. Ask me for gift ideas or a product.";
    response.products = (context.wishlist || []).slice(0, 4);
    return response;
  }
  if (/premium|member benefits|membership/.test(query)) return { text: "LocalDukaan Premium makes everyday local shopping simpler.", premium: true, quickReplies: ["Get Premium", "Find Products"] };
  if (/voucher|coupon|coupons/.test(query)) return { text: context.vouchers?.length ? "Here are your available frontend vouchers." : "You do not have any available vouchers yet. You earn a ₹100 voucher after a completed demo order.", vouchers: (context.vouchers || []).filter((voucher) => voucher.status === "available"), quickReplies: ["Go to checkout", "Find Products"] };
  if (/order.*(kaha|where|track|status)|mera order/.test(query)) return { text: "Here is the latest order status from this frontend demo — live GPS tracking is not connected yet.", orders: orders.slice(0, 1), quickReplies: ["View Orders", "Find Products"] };
  if (/(add|isko|this).*cart|cart.*add/.test(query) && context.lastProducts?.[0]) return { text: `${context.lastProducts[0].name} is ready to add to your cart.`, action: { type: "cart", product: context.lastProducts[0] }, quickReplies: ["View Cart", "Find Products"] };
  if (/basket|grocery.*(1000|budget)|1000.*grocery/.test(query)) {
    const basket = groceryBasket(budget || 1000);
    const total = basket.reduce((sum, product) => sum + product.price, 0);
    return { text: `I put together a local grocery basket for ₹${total}. You still have ₹${Math.max(0, (budget || 1000) - total)} left.`, products: basket, basket: true, quickReplies: ["Add all to Cart", "Find Stores"] };
  }
  if (/birthday|gift|present/.test(query)) {
    response.text = "Sure! Here are locally available gift ideas. ✨";
    response.products = products.filter((product) => ["Flowers", "Gifts", "Bakery", "Beauty"].includes(product.category) && product.stock !== false).sort((a, b) => b.rating - a.rating).slice(0, 4);
    response.quickReplies = ["Under ₹500", "Add to cart", "Find Stores"];
    return response;
  }
  if (/nearby.*(store|grocery)|store.*nearby|grocery store/.test(query)) {
    response.text = "Here are nearby local stores, sorted by distance.";
    response.stores = stores.filter((store) => /grocery|dairy|fruits/.test(normalise(store.category))).sort((a, b) => Number(a.distance) - Number(b.distance)).slice(0, 4);
    response.quickReplies = ["Fastest delivery", "Find Products", "Top rated"];
    return response;
  }
  if (/^(find|search|show|browse).*store/.test(query) || /^find stores?$/.test(query)) {
    response.text = "Here are well-rated local stores near you.";
    response.stores = stores.slice().sort((a, b) => Number(a.distance) - Number(b.distance)).slice(0, 4);
    return response;
  }
  if (fast) {
    response.text = "These are the quickest available local picks.";
    response.products = products.filter((product) => product.stock !== false).sort((a, b) => deliveryMinutes(a.storeDelivery) - deliveryMinutes(b.storeDelivery) || b.rating - a.rating).slice(0, 4);
    response.quickReplies = ["Under ₹500", "Add to cart", "Find Stores"];
    return response;
  }
  if (/^(find|search|show|browse).*product/.test(query) || /^under \d+/.test(query)) {
    response.products = products.filter((product) => product.stock !== false && (!budget || product.price <= budget)).sort((a, b) => b.rating - a.rating).slice(0, 4);
    response.text = `Here are ${budget ? `local picks under ₹${budget}` : "popular local picks"}.`;
    return response;
  }

  response.products = searchProducts(message, { budget, limit: 4 });
  if (response.products.length) {
    response.text = `I found ${response.products.length} local match${response.products.length > 1 ? "es" : ""}${budget ? ` under ₹${budget}` : ""}.`;
    response.quickReplies = budget ? ["Fastest delivery", "Add to cart", "Find Stores"] : ["Under ₹500", "Fastest delivery", "Find Stores"];
    return response;
  }
  return { text: "Sorry, I couldn't find exactly what you're looking for. Try products, categories, or nearby stores.", quickReplies: ["Search Products", "Browse Categories", "Find Nearby Stores"] };
};
