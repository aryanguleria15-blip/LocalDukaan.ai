import { Link } from "react-router-dom";
import { Clock3, MapPin, Sparkles, Crown, ArrowUpRight, ShoppingBasket, UtensilsCrossed, Pill, Wrench } from "lucide-react";
import { useCommerce } from "@/hooks/useCommerce";
import products from "@/pages/Products/productsData";
import stores from "@/pages/Stores/storesData";
import Container from "@/components/common/Container";

const moments = [
  { icon: ShoppingBasket, time: "Morning", copy: "Milk, bread & fruits", category: "Grocery" },
  { icon: UtensilsCrossed, time: "Lunch", copy: "Groceries & local food", category: "Food" },
  { icon: Pill, time: "Evening", copy: "Snacks & pharmacy", category: "Pharmacy" },
  { icon: Wrench, time: "Anytime", copy: "A little help at home", category: "Services" },
];

const CommerceDiscovery = () => {
  const { isPremium, activatePremium } = useCommerce();
  const fast = products.filter((product) => Number.parseInt(product.storeDelivery, 10) <= 20).slice(0, 4);
  const radar = [...stores].sort((a, b) => Number.parseFloat(a.distance) - Number.parseFloat(b.distance)).slice(0, 4);
  return <>
    <section className="bg-background py-20"><Container>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
        <div className="rounded-3xl bg-ink p-7 text-white shadow-lifted sm:p-10"><p className="text-sm font-bold uppercase tracking-[.2em] text-marigold-light">One platform. Every local need.</p><h2 className="mt-4 max-w-xl font-display text-4xl leading-tight sm:text-5xl">Your local world, together in one place.</h2><p className="mt-5 max-w-xl text-white/70">From a morning milk run to dinner, repairs and a ride home — LocalDukaan brings the neighbourhood to one cart.</p><div className="mt-7 flex flex-wrap gap-2">{["Groceries", "Food", "Pharmacy", "Shopping", "Services", "Ride", "Parcel", "Home"].map((item) => <span key={item} className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm">{item}</span>)}</div></div>
        <div className="rounded-3xl border border-violet/25 bg-gradient-to-br from-violet/15 via-card to-card p-7 shadow-soft"><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-wider text-violet">LocalDukaan Pass</p><h2 className="mt-2 text-3xl font-bold text-foreground">One membership. Everything local.</h2></div><Crown className="text-violet" size={34} /></div><ul className="mt-6 space-y-2 text-sm text-muted-foreground"><li>✓ Free delivery across eligible local orders</li><li>✓ Member vouchers and exclusive deals</li><li>✓ AI shopping recommendations</li></ul>{isPremium ? <p className="mt-7 rounded-xl bg-jade/10 px-4 py-3 font-bold text-jade">Premium ✓ — your free delivery is active</p> : <button type="button" onClick={activatePremium} className="mt-7 rounded-xl bg-violet px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-card">Get Premium · ₹99/month</button>}<p className="mt-3 text-xs text-muted-foreground">Frontend membership simulation — billing is not connected.</p></div>
      </div>
    </Container></section>

    <section className="bg-muted/45 py-20"><Container>
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-bold uppercase tracking-wider text-primary">Need it now?</p><h2 className="mt-2 text-3xl font-bold text-foreground">Quick local picks, without the detour.</h2></div><Link to="/products" className="inline-flex items-center gap-1 text-sm font-bold text-primary">Shop all <ArrowUpRight size={16} /></Link></div>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{fast.map((item, index) => <Link key={item.id} to={`/products/${item.id}`} className="group rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:-translate-y-1 hover:border-primary/40"><div className="flex items-center justify-between"><span className="rounded-full bg-jade/10 px-2.5 py-1 text-xs font-bold text-jade">Under {index < 2 ? 20 : 30} min</span><Clock3 size={16} className="text-muted-foreground" /></div><p className="mt-6 line-clamp-1 font-bold text-foreground group-hover:text-primary">{item.name}</p><p className="mt-1 text-sm text-muted-foreground">{item.storeName} · ₹{item.price}</p></Link>)}</div>
    </Container></section>

    <section className="bg-background py-20"><Container>
      <div className="grid gap-10 lg:grid-cols-2"><div><p className="text-sm font-bold uppercase tracking-wider text-violet">Local Discovery Radar</p><h2 className="mt-2 text-3xl font-bold text-foreground">What’s happening around you?</h2><p className="mt-3 text-muted-foreground">Development data shown from nearby stores — no GPS claims.</p><div className="mt-6 space-y-3">{radar.map((store, index) => <Link key={store.id} to={`/store/${store.id}`} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:border-primary/40"><div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary"><MapPin size={17} /></span><div><p className="font-bold text-foreground">{store.name}</p><p className="text-sm text-muted-foreground">{["Nearby now", "Trending nearby", "Popular today", "Fast delivery"][index]}</p></div></div><span className="text-sm font-semibold text-primary">{store.distance}</span></Link>)}</div></div>
      <div><p className="text-sm font-bold uppercase tracking-wider text-jade">Complete your day</p><h2 className="mt-2 text-3xl font-bold text-foreground">A local rhythm, not another app.</h2><div className="mt-6 grid gap-3 sm:grid-cols-2">{moments.map(({ icon: Icon, time, copy, category }) => <Link key={time} to={`/products?category=${encodeURIComponent(category)}`} className="rounded-2xl border border-border bg-card p-4 shadow-soft transition hover:-translate-y-0.5 hover:border-jade/40"><Icon size={19} className="text-jade" /><p className="mt-5 font-bold text-foreground">{time}</p><p className="mt-1 text-sm text-muted-foreground">{copy}</p></Link>)}</div><div className="mt-6 rounded-2xl border border-violet/20 bg-violet/10 p-4 text-sm text-muted-foreground"><span className="font-bold text-violet"><Sparkles size={15} className="mr-1 inline" /> AI Match</span> appears only where a suggestion is useful — never as a promise of a live AI model.</div></div></div>
    </Container></section>
  </>;
};

export default CommerceDiscovery;
