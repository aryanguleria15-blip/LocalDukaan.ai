import { Link } from "react-router-dom";
import { Sparkles, Plus } from "lucide-react";
import products from "@/pages/Products/productsData";
import { useCommerce } from "@/hooks/useCommerce";

const companionTerms = {
  milk: ["Bread", "Croissant", "Apple"],
  pasta: ["Garlic Bread", "Bread"],
  laptop: ["Mouse", "USB-C Cable"],
  phone: ["USB-C Cable", "Fast Charging Adapter"],
  pizza: ["Cold Coffee", "Garlic Bread"],
};

const SmartBasket = () => {
  const { cart, addToCart } = useCommerce();
  const names = cart.map((item) => item.name.toLowerCase()).join(" ");
  const terms = Object.entries(companionTerms).find(([term]) => names.includes(term))?.[1] || ["Fresh Milk", "Brown Bread", "Apple"];
  const suggestions = products.filter((product) => !cart.some((item) => item.id === product.id) && terms.some((term) => product.name.includes(term))).slice(0, 3);
  if (!cart.length || !suggestions.length) return null;

  return (
    <div className="rounded-3xl border border-violet/20 bg-gradient-to-br from-violet/10 to-card p-5 shadow-soft">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet text-white"><Sparkles size={18} /></span>
        <div><h2 className="font-bold text-foreground">Smart Basket</h2><p className="text-sm text-muted-foreground">You may also need these with your local picks.</p></div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {suggestions.map((item) => <div key={item.id} className="rounded-xl border border-border bg-card p-3">
          <Link to={`/products/${item.id}`} className="line-clamp-1 text-sm font-semibold text-foreground hover:text-primary">{item.name}</Link>
          <p className="mt-1 text-xs text-muted-foreground">{item.storeName}</p>
          <div className="mt-3 flex items-center justify-between"><span className="font-bold text-primary">₹{item.price}</span><button type="button" onClick={() => addToCart(item)} className="rounded-lg bg-primary p-1.5 text-white"><Plus size={15} /></button></div>
        </div>)}
      </div>
    </div>
  );
};

export default SmartBasket;
