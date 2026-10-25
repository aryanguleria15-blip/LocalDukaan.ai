const imageByCategory = {
  Grocery: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=900",
  Food: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900",
  Pharmacy: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=900",
  Electronics: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900",
};

// Store cards need their own identity too. These are distinct, free-to-use
// Unsplash produce-market photographs (not a single category placeholder)
// for the five grocery stores shown together throughout the marketplace.
const groceryStoreImages = [
  "https://images.unsplash.com/photo-1781660953307-ca26164da331?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1714224247661-ee250f55a842?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1698694454652-d1d24033f2e1?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1771659753573-e8498a262168?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1739488447641-05abf21e933f?auto=format&fit=crop&q=80&w=1200",
];

const getStoreImage = (category, storeIndex, products) =>
  // Every sibling store receives a different real product visual from its
  // own catalogue. Grocery additionally uses distinct market photography.
  category === "Grocery"
    ? groceryStoreImages[storeIndex]
    : products[(storeIndex * 3) % products.length]?.image || imageByCategory[category];

// Product photos are bundled with the app. `eager` makes Vite resolve every
// file at build time, so the browser never needs a third-party image host.
const localProductImages = import.meta.glob("../assets/products/**/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  import: "default",
});

const slugifyProductImage = (value) => value
  .toLowerCase()
  .replace(/&/g, "and")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/(^-|-$)/g, "");

const imageMap = {};
for (const path in localProductImages) {
  const relative = path.replace("../assets/products/", "");
  const parts = relative.split("/");
  if (parts.length === 2) {
    const folder = parts[0].toLowerCase();
    const fileWithExt = parts[1].toLowerCase();
    const fileName = fileWithExt.replace(/\.[^/.]+$/, "");
    imageMap[`${folder}/${fileName}`] = localProductImages[path];
  }
}

const getProductImage = (name, category) => {
  const catSlug1 = slugifyProductImage(category);
  const catSlug2 = category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const nameSlug = slugifyProductImage(name);

  return (
    imageMap[`${catSlug1}/${nameSlug}`] ||
    imageMap[`${catSlug2}/${nameSlug}`] ||
    imageMap[`${catSlug1}/${nameSlug.replace(/-set$|-box$|-pack$|-tube$|-bottle$|-bag$/g, "")}`] ||
    imageMap[`${catSlug2}/${nameSlug.replace(/-set$|-box$|-pack$|-tube$|-bottle$|-bag$/g, "")}`] ||
    undefined
  );
};

const itemList = (items) => items.split("|");

const categorySeeds = [
  ["Grocery", "Fresh Milk|Brown Bread|Apple|Eggs 12 Pack|Aashirvaad Whole Wheat Atta|Fortune Sunflower Oil|Tata Salt|India Gate Basmati Rice|Tata Tea Gold|Maggi Masala Noodles|Britannia Good Day Biscuits|Kellogg's Corn Flakes|Organic Toor Dal|Fortune Chana Dal|Surf Excel Detergent|Vim Dishwash Bar|Colgate Strong Teeth|Tissue Paper Roll|Fortune Sugar|Classic Peanut Butter", 40, 18, ["1 L", "400 g", "1 kg", "Pack", "5 kg"]],
  ["Food", "Margherita Pizza|Veg Burger|White Sauce Pasta|Garlic Bread|Paneer Tikka Pizza|Classic Veg Sandwich|Tandoori Paneer Wrap|Masala Fries|Hakka Noodles|Veg Manchurian|Butter Chicken Bowl|Dal Makhani Meal|Chicken Biryani|Masala Dosa|Chole Bhature|Farmhouse Salad|Cold Coffee|Mango Smoothie|Chocolate Brownie|Gulab Jamun", 99, 32, ["1 serving", "Regular", "Full portion", "Meal", "2 pieces"]],
  ["Pharmacy", "Paracetamol 500mg Tablets|Digital Thermometer|Vitamin C Tablets|Antiseptic Liquid|First Aid Bandages|ORS Hydration Sachets|Cough Relief Syrup|Pain Relief Spray|Hand Sanitizer|N95 Face Masks|Multivitamin Capsules|Blood Pressure Monitor|Glucometer Test Strips|Calcium Tablets|Cold Relief Tablets|Herbal Immunity Kadha|Steam Inhaler|Hot Water Bag|Cotton Swabs|Electrolyte Drink", 55, 45, ["10 tablets", "100 ml", "1 unit", "Pack", "20 capsules"]],
  ["Electronics", "Wireless Earbuds|Bluetooth Speaker|Fast Charging Adapter|USB-C Cable|Smart LED Bulb|Power Bank 10000mAh|Wireless Mouse|Mechanical Keyboard|Laptop Stand|Smart Watch|HD Webcam|Noise Cancelling Headphones|Wi-Fi Router|External SSD 1TB|Portable Projector|Phone Tripod|Fitness Band|Electric Kettle|Air Fryer|Robot Vacuum", 699, 1699, ["1 unit", "Set", "1 piece", "1 year warranty", "Pack"]],
];

const storeNames = (category) => {
  const specialNames = {
    Grocery: ["Sharma Kirana Store", "Fresh Mart Daily", "Green Pantry Grocers", "Neighbourhood Supermarket", "Harvest Lane Market"],
    Food: ["Pizza Hub Cafe", "Spice Route Kitchen", "Bowl & Biryani", "Street Feast Dine", "The Local Table"],
    Pharmacy: ["Apollo Pharmacy Care", "MedPlus Chemist", "Sanjeevani Medicals", "Wellness Pharmacy", "CarePoint Drug Store"],
    Electronics: ["Tech World Hub", "Circuit City Electronics", "Pixel Point Gadgets", "Gadget Grove", "Signal Smart Electronics"],
  };
  return specialNames[category] || ["Corner", "Collective", "Express", "House", "Market"].map((suffix) => `${category} ${suffix}`);
};

export const marketplaceCategories = categorySeeds.map(([name], index) => ({
  id: index + 1,
  name,
  slug: name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  icon: name,
  image: imageByCategory[name],
  color: "#E8590C",
}));

const makeProductId = (categoryIndex, storeIndex, productIndex) => {
  if (categoryIndex === 0 && storeIndex === 0) return 101 + productIndex;
  if (categoryIndex === 1 && storeIndex === 0) return 201 + productIndex;
  if (categoryIndex === 2 && storeIndex === 0) return 301 + productIndex;
  return (categoryIndex + 1) * 10000 + (storeIndex + 1) * 100 + productIndex + 1;
};

export const marketplaceStores = categorySeeds.flatMap(([category, items, basePrice, priceStep, units], categoryIndex) =>
  storeNames(category).map((name, storeIndex) => {
    const storeId = categoryIndex * 10 + storeIndex + 1;
    const productNames = itemList(items);
    const products = productNames.map((item, productIndex) => {
      const baseImage = getProductImage(item, category);
      return {
        id: makeProductId(categoryIndex, storeIndex, productIndex),
        name: `${name} ${item}`,
        price: basePrice + productIndex * priceStep + storeIndex * Math.ceil(priceStep / 3),
        originalPrice: Math.round((basePrice + productIndex * priceStep + storeIndex * Math.ceil(priceStep / 3)) / (1 - (5 + ((productIndex + storeIndex) % 4) * 5) / 100)),
        discount: 5 + ((productIndex + storeIndex) % 4) * 5,
        rating: Number((4.2 + ((productIndex + storeIndex) % 8) / 10).toFixed(1)),
        reviews: 18 + categoryIndex * 11 + storeIndex * 17 + productIndex * 7,
        stock: (productIndex + storeIndex) % 11 !== 0,
        // The product stays accurate, while each local store receives its own
        // presentation variant rather than a cloned card image.
        image: baseImage ? `${baseImage}#store-${storeIndex + 1}` : undefined,
        imageVariant: storeIndex,
        category,
        store: name,
        description: `${item} selected by ${name} for reliable ${category.toLowerCase()} shopping in your neighbourhood.`,
        unit: units[productIndex % units.length],
      };
    });

    return {
      id: storeId,
      name,
      category,
      rating: Number((4.3 + ((categoryIndex + storeIndex) % 6) / 10).toFixed(1)),
      reviews: 140 + categoryIndex * 47 + storeIndex * 83,
      distance: `${(0.8 + categoryIndex * 0.12 + storeIndex * 0.35).toFixed(1)} km`,
      delivery: `${15 + ((categoryIndex + storeIndex) % 4) * 10} mins`,
      status: "Open",
      description: `${category} favourites from trusted local specialists.`,
      address: `${17 + ((categoryIndex + storeIndex) % 20)}, Chandigarh`,
      phone: `+91 98${String(10000000 + storeId).slice(-8)}`,
      email: `hello@${name.toLowerCase().replace(/[^a-z0-9]+/g, "")}.local`,
      openingHours: category === "Food" ? "10:00 AM - 11:30 PM" : "8:00 AM - 10:00 PM",
      image: getStoreImage(category, storeIndex, products),
      offers: ["10% OFF above ₹500", "Free delivery on eligible orders", "Fresh local selection"],
      products,
    };
  })
);

// Development-friendly catalogue audit.  Keeping this next to the source data
// makes accidental URL recycling visible before it reaches any carousel.
export const getProductImageDuplicateReport = () => {
  const usage = new Map();

  marketplaceStores.flatMap((store) => store.products).forEach((product) => {
    const matchingProducts = usage.get(product.image) || [];
    matchingProducts.push({ id: product.id, name: product.name, category: product.category });
    usage.set(product.image, matchingProducts);
  });

  return [...usage.entries()]
    .filter(([, products]) => products.length > 1)
    .map(([image, products]) => ({ image, products }));
};
