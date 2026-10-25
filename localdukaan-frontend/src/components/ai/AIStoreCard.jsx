import { Clock3, MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";

const AIStoreCard = ({ store }) => (
  <article className="flex gap-3 rounded-2xl border border-border bg-card p-3 shadow-soft">
    <img src={store.image} alt="" className="h-16 w-16 rounded-xl object-cover" />
    <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{store.name}</p><p className="text-xs text-muted-foreground">{store.category} · {store.status}</p><div className="mt-1 flex gap-2 text-[11px] text-muted-foreground"><span className="inline-flex items-center gap-0.5"><Star size={11} className="fill-marigold text-marigold" />{store.rating}</span><span className="inline-flex items-center gap-0.5"><MapPin size={11} />{store.distance}</span><span className="inline-flex items-center gap-0.5"><Clock3 size={11} />{store.delivery}</span></div><Link to={`/store/${store.id}`} className="mt-2 inline-block text-xs font-bold text-violet">View store →</Link></div>
  </article>
);
export default AIStoreCard;
