import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Store, Package, DollarSign, Edit3, Save, X,
  ShoppingBag, Clock, CheckCircle, AlertCircle, Sparkles
} from "lucide-react";
import toast from "react-hot-toast";
import Container from "@/components/common/Container";
import { useAuth } from "@/hooks/useAuth";
import api, { apiMessage } from "@/services/api";

const StatCard = ({ icon: Icon, label, value, color, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="rounded-2xl border border-border bg-card p-6 shadow-soft"
  >
    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${color} mb-4`}>
      <Icon size={22} />
    </div>
    <p className="text-sm font-medium text-muted-foreground">{label}</p>
    <p className="mt-1 font-display text-3xl font-bold text-foreground">{value ?? "—"}</p>
  </motion.div>
);

const STORE_CATEGORIES = [
  "Grocery & Dairy", "Fruits & Vegetables", "Bakery & Sweets",
  "Pharmacy", "Electronics", "Clothing & Fashion",
  "Restaurant & Food", "Hardware & Tools", "Flowers & Gifts", "Other",
];

const SellerDashboard = () => {
  const { user, setUser } = useAuth();
  const [stats, setStats] = useState(null);
  const [statsError, setStatsError] = useState("");
  const [catalogueAvailable, setCatalogueAvailable] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    storeName: user?.storeName || "",
    storeDescription: user?.storeDescription || "",
    storeCategory: user?.storeCategory || "",
  });

  useEffect(() => {
    api.get("/seller/stats")
      .then((res) => {
        setStats(res.data.stats);
        setCatalogueAvailable(res.data.catalogueAvailable !== false);
      })
      .catch((error) => setStatsError(apiMessage(error, "Unable to load your latest store statistics.")));
  }, []);

  const saveProfile = async () => {
    setSaving(true);
    try {
      const { data } = await api.patch("/seller/profile", form);
      setUser(data.seller);
      toast.success("Store profile updated ✅");
      setEditing(false);
    } catch (err) {
      toast.error(apiMessage(err, "Failed to update profile"));
    } finally {
      setSaving(false);
    }
  };

  const isApproved = user?.isApproved;

  return (
    <section className="min-h-screen bg-muted/40 py-8">
      <Container>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-marigold text-white text-xl font-bold shadow-glow-marigold">
              {user?.storeName?.[0] || user?.name?.[0] || "S"}
            </div>
            <div>
              <div className="mb-0.5 flex items-center gap-2 text-sm font-semibold text-jade">
                <Store size={13} /> Seller Dashboard
              </div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">
                {user?.storeName || "Your Store"}
              </h1>
              <div className="mt-1 flex items-center gap-2">
                {isApproved ? (
                  <span className="flex items-center gap-1 rounded-full bg-jade/10 px-2.5 py-1 text-xs font-bold text-jade">
                    <CheckCircle size={11} /> Live & Approved
                  </span>
                ) : (
                  <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-700">
                    <Clock size={11} /> Pending Admin Approval
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {!isApproved && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4"
          >
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold text-amber-800">Waiting for approval</p>
              <p className="text-sm text-amber-700">Your seller account is under review. You'll be notified once an admin approves your store. This usually takes 24 hours.</p>
            </div>
          </motion.div>
        )}

        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard icon={ShoppingBag} label="Total Orders" value={stats?.totalOrders ?? 0} color="bg-violet/10 text-violet" delay={0.05} />
          <StatCard icon={DollarSign} label="Revenue" value={stats?.totalRevenue ? `₹${stats.totalRevenue}` : "₹0"} color="bg-jade/10 text-jade" delay={0.1} />
          <StatCard icon={Package} label="Products" value={stats?.totalProducts ?? 0} color="bg-primary/10 text-primary" delay={0.15} />
          <StatCard icon={Clock} label="Pending Orders" value={stats?.pendingOrders ?? 0} color="bg-amber-100 text-amber-700" delay={0.2} />
        </div>

        {statsError && (
          <p role="alert" className="-mt-4 mb-6 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            {statsError}
          </p>
        )}

        {!catalogueAvailable && (
          <p className="-mt-4 mb-6 rounded-xl border border-violet/20 bg-violet/5 px-4 py-3 text-sm text-muted-foreground">
            Product counts and catalogue management will appear once the seller product catalogue is connected. Order and revenue figures reflect matching store items.
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Store Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-soft"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-foreground">Store Profile</h2>
              {!editing ? (
                <button
                  id="edit-profile-btn"
                  type="button"
                  onClick={() => setEditing(true)}
                  className="flex items-center gap-1.5 rounded-xl border border-border px-4 py-2 text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:bg-primary/5"
                >
                  <Edit3 size={14} /> Edit
                </button>
              ) : (
                <div className="flex gap-2">
                  <button type="button" onClick={() => setEditing(false)} className="flex items-center gap-1.5 rounded-xl border border-border px-3 py-2 text-sm text-muted-foreground hover:bg-muted">
                    <X size={14} /> Cancel
                  </button>
                  <button
                    id="save-profile-btn"
                    type="button"
                    onClick={saveProfile}
                    disabled={saving}
                    className="flex items-center gap-1.5 rounded-xl bg-gradient-marigold px-4 py-2 text-sm font-semibold text-white shadow-glow-marigold disabled:opacity-70"
                  >
                    <Save size={14} /> {saving ? "Saving…" : "Save"}
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Store Name</label>
                {editing ? (
                  <input
                    id="store-name-input"
                    value={form.storeName}
                    onChange={(e) => setForm((f) => ({ ...f, storeName: e.target.value }))}
                    className="w-full rounded-xl border border-border bg-muted/40 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                ) : (
                  <p className="text-foreground font-medium">{user?.storeName || <span className="text-muted-foreground italic">Not set</span>}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Category</label>
                {editing ? (
                  <select
                    id="store-category-select"
                    value={form.storeCategory}
                    onChange={(e) => setForm((f) => ({ ...f, storeCategory: e.target.value }))}
                    className="w-full rounded-xl border border-border bg-muted/40 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                  >
                    <option value="">Select category</option>
                    {STORE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                ) : (
                  <p className="text-foreground">{user?.storeCategory || <span className="text-muted-foreground italic">Not set</span>}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Description</label>
                {editing ? (
                  <textarea
                    id="store-desc-input"
                    rows={3}
                    value={form.storeDescription}
                    onChange={(e) => setForm((f) => ({ ...f, storeDescription: e.target.value }))}
                    className="w-full resize-none rounded-xl border border-border bg-muted/40 px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-4 focus:ring-primary/15"
                  />
                ) : (
                  <p className="text-foreground leading-relaxed">{user?.storeDescription || <span className="text-muted-foreground italic">Not set</span>}</p>
                )}
              </div>

              <div className="h-px bg-border" />

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Account Info</label>
                <p className="text-sm text-foreground">{user?.name}</p>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
            </div>
          </motion.div>

          {/* AI Tips Card */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-soft"
          >
            <h2 className="mb-4 font-display text-xl font-bold text-foreground flex items-center gap-2">
              <Sparkles size={18} className="text-violet" /> Seller Tips
            </h2>
            <div className="space-y-3">
              {[
                { emoji: "📸", tip: "Add high-quality photos — listings with photos get 3× more orders" },
                { emoji: "⚡", tip: "Offer express delivery to rank higher in AI-powered recommendations" },
                { emoji: "🏷️", tip: "Use competitive pricing — our AI compares prices across 50+ local stores" },
                { emoji: "⭐", tip: "Respond to orders quickly to build your store rating" },
                { emoji: "🤖", tip: "Complete your store profile for better AI search visibility" },
              ].map(({ emoji, tip }) => (
                <div key={tip} className="flex items-start gap-3 rounded-xl bg-muted/50 p-3">
                  <span className="text-lg shrink-0">{emoji}</span>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default SellerDashboard;
