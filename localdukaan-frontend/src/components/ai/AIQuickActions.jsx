import { Gift, PackageSearch, Store, Truck, Crown, ReceiptText, MapPin } from "lucide-react";

const actions = [
  ["Find Products", PackageSearch], ["Find Stores", Store], ["Under ₹500", ReceiptText], ["Fast Delivery", Truck], ["Gift Ideas", Gift], ["Premium Benefits", Crown], ["Track Order", MapPin],
];
const AIQuickActions = ({ onSelect, compact = false, items }) => <div className={compact ? "flex flex-wrap gap-2" : "grid grid-cols-2 gap-2"}>{(items || actions.map(([label]) => label)).map((label) => { const item = actions.find(([name]) => name === label); const Icon = item?.[1] || PackageSearch; return <button key={label} type="button" onClick={() => onSelect(label)} className={compact ? "rounded-full border border-violet/20 bg-violet/5 px-3 py-1.5 text-xs font-semibold text-violet transition hover:bg-violet/10" : "flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-left text-xs font-bold text-foreground shadow-soft transition hover:border-violet/35 hover:bg-violet/5"}><Icon size={14} className="text-violet" />{label}</button>; })}</div>;
export default AIQuickActions;
