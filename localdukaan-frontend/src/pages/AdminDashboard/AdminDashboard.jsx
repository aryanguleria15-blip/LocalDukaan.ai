import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Store, Trash2, RefreshCw, CheckCircle, XCircle, Clock, Crown,
  TrendingUp, AlertTriangle, Bike, PackageCheck, UserPlus
} from "lucide-react";
import toast from "react-hot-toast";
import Container from "@/components/common/Container";
import api, { apiMessage } from "@/services/api";

const StatCard = ({ icon: Icon, label, value, color, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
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

const TABS = ["Overview", "Users", "Sellers", "Delivery"];
const EMPTY_PARTNER_FORM = { name: "", email: "", phone: "", password: "" };

const AdminDashboard = () => {
  const [tab, setTab] = useState("Overview");
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [partners, setPartners] = useState([]);
  const [deliveryOrders, setDeliveryOrders] = useState([]);
  const [partnerForm, setPartnerForm] = useState(EMPTY_PARTNER_FORM);
  const [assignmentByOrder, setAssignmentByOrder] = useState({});
  const [isCreatingPartner, setIsCreatingPartner] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, sellersRes, partnersRes, ordersRes] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/admin/users"),
        api.get("/admin/sellers"),
        api.get("/admin/delivery-partners?limit=100"),
        api.get("/admin/orders/delivery-eligible?limit=100"),
      ]);
      setStats(statsRes.data.stats);
      setUsers(usersRes.data.users);
      setSellers(sellersRes.data.sellers);
      setPartners(partnersRes.data.partners);
      setDeliveryOrders(ordersRes.data.orders);
    } catch (err) {
      toast.error(apiMessage(err, "Failed to load admin data"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Queue the initial request after mount; this avoids a synchronous state
    // update in the effect body while preserving the existing loading UI.
    const timer = window.setTimeout(() => { void fetchAll(); }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const approveSeller = async (id) => {
    try {
      await api.patch(`/admin/sellers/${id}/approve`);
      toast.success("Seller approved! ✅");
      fetchAll();
    } catch (err) { toast.error(apiMessage(err)); }
  };

  const rejectSeller = async (id) => {
    try {
      await api.patch(`/admin/sellers/${id}/reject`);
      toast.success("Seller unapproved");
      fetchAll();
    } catch (err) { toast.error(apiMessage(err)); }
  };

  const deleteUser = async (id, name) => {
    if (!confirm(`Delete user "${name}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/admin/users/${id}`);
      toast.success("User deleted");
      fetchAll();
    } catch (err) { toast.error(apiMessage(err)); }
  };

  const createDeliveryPartner = async (event) => {
    event.preventDefault();
    setIsCreatingPartner(true);
    try {
      await api.post("/admin/delivery-partners", partnerForm);
      setPartnerForm(EMPTY_PARTNER_FORM);
      toast.success("Delivery partner created");
      await fetchAll();
    } catch (err) {
      toast.error(apiMessage(err, "Unable to create delivery partner"));
    } finally {
      setIsCreatingPartner(false);
    }
  };

  const setPartnerStatus = async (partner) => {
    const nextStatus = !partner.isActive;
    const action = nextStatus ? "activate" : "deactivate";
    if (!confirm(`${action[0].toUpperCase()}${action.slice(1)} ${partner.name}?`)) return;

    try {
      await api.patch(`/admin/delivery-partners/${partner._id}/status`, { isActive: nextStatus });
      toast.success(`Delivery partner ${nextStatus ? "activated" : "deactivated"}`);
      await fetchAll();
    } catch (err) {
      toast.error(apiMessage(err, "Unable to update delivery partner"));
    }
  };

  const assignOrder = async (order) => {
    const selectedPartnerId = assignmentByOrder[order._id] || order.deliveryPartner?._id;
    if (!selectedPartnerId) {
      toast.error("Select an active delivery partner first");
      return;
    }

    try {
      await api.patch(`/admin/orders/${order._id}/delivery-partner`, {
        deliveryPartnerId: selectedPartnerId,
      });
      toast.success(order.deliveryPartner ? "Order reassigned" : "Order assigned");
      await fetchAll();
    } catch (err) {
      toast.error(apiMessage(err, "Unable to assign this order"));
    }
  };

  return (
    <section className="min-h-screen bg-muted/40 py-8">
      <Container>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-destructive">
                <Crown size={14} /> Admin Panel
              </div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-foreground">
                Control Center
              </h1>
              <p className="mt-1 text-muted-foreground">Manage users, sellers, and platform settings</p>
            </div>
            <button
              id="admin-refresh-btn"
              type="button"
              onClick={fetchAll}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:border-primary/40 hover:bg-primary/5 disabled:opacity-50"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <StatCard icon={Users} label="Total Shoppers" value={stats?.totalUsers} color="bg-violet/10 text-violet" delay={0.05} />
          <StatCard icon={Store} label="Total Sellers" value={stats?.totalSellers} color="bg-jade/10 text-jade" delay={0.1} />
          <StatCard icon={Clock} label="Pending Approval" value={stats?.pendingSellers} color="bg-primary/10 text-primary" delay={0.15} />
          <StatCard icon={TrendingUp} label="Platform Health" value="✓ Live" color="bg-green-100 text-green-700" delay={0.2} />
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-1 rounded-2xl border border-border bg-card p-1.5 shadow-soft w-fit">
          {TABS.map((t) => (
            <button
              key={t}
              id={`admin-tab-${t.toLowerCase()}`}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-xl px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                tab === t ? "bg-gradient-marigold text-white shadow-glow-marigold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {tab === "Overview" && (
            <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h2 className="mb-4 font-display text-lg font-bold text-foreground flex items-center gap-2">
                  <AlertTriangle size={18} className="text-primary" /> Pending Seller Approvals
                </h2>
                {sellers.filter((s) => !s.isApproved).length === 0 ? (
                  <div className="flex flex-col items-center py-10 text-muted-foreground">
                    <CheckCircle size={36} className="mb-3 text-jade" />
                    <p className="font-medium">No pending approvals</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {sellers.filter((s) => !s.isApproved).map((seller) => (
                      <div key={seller._id} className="flex items-center justify-between rounded-xl border border-border p-4">
                        <div>
                          <p className="font-semibold text-foreground">{seller.storeName || seller.name}</p>
                          <p className="text-sm text-muted-foreground">{seller.email} • {seller.storeCategory || "No category"}</p>
                        </div>
                        <div className="flex gap-2">
                          <button type="button" onClick={() => approveSeller(seller._id)} className="flex items-center gap-1.5 rounded-xl bg-jade/10 px-3 py-2 text-sm font-semibold text-jade transition-colors hover:bg-jade/20">
                            <CheckCircle size={14} /> Approve
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {tab === "Users" && (
            <motion.div key="users" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                <div className="border-b border-border px-6 py-4">
                  <h2 className="font-display text-lg font-bold text-foreground">All Shoppers ({users.filter(u => u.role === "user").length})</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-border bg-muted/40">
                      <tr>
                        {["Name", "Email", "Phone", "Joined", "Actions"].map((h) => (
                          <th key={h} className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {users.filter(u => u.role === "user").map((u) => (
                        <tr key={u._id} className="hover:bg-muted/40 transition-colors">
                          <td className="px-4 py-3 font-medium text-foreground">{u.name}</td>
                          <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                          <td className="px-4 py-3 text-muted-foreground">{u.phone}</td>
                          <td className="px-4 py-3 text-muted-foreground">{new Date(u.createdAt).toLocaleDateString("en-IN")}</td>
                          <td className="px-4 py-3">
                            <button type="button" onClick={() => deleteUser(u._id, u.name)} className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive">
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {users.filter(u => u.role === "user").length === 0 && (
                    <div className="py-16 text-center text-muted-foreground">No shoppers registered yet</div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {tab === "Sellers" && (
            <motion.div key="sellers" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                <div className="border-b border-border px-6 py-4">
                  <h2 className="font-display text-lg font-bold text-foreground">All Sellers ({sellers.length})</h2>
                </div>
                <div className="divide-y divide-border">
                  {sellers.map((seller) => (
                    <div key={seller._id} className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between hover:bg-muted/40 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white font-bold text-sm ${seller.isApproved ? "bg-jade" : "bg-muted-foreground"}`}>
                          {seller.storeName?.[0] || seller.name?.[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{seller.storeName || "Unnamed Store"}</p>
                          <p className="text-xs text-muted-foreground">{seller.email} • {seller.storeCategory || "No category"}</p>
                          <p className="text-xs text-muted-foreground">Owner: {seller.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${seller.isApproved ? "bg-jade/10 text-jade" : "bg-amber-100 text-amber-700"}`}>
                          {seller.isApproved ? "✓ Approved" : "⏳ Pending"}
                        </span>
                        {seller.isApproved ? (
                          <button type="button" onClick={() => rejectSeller(seller._id)} className="flex items-center gap-1.5 rounded-xl border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive">
                            <XCircle size={13} /> Revoke
                          </button>
                        ) : (
                          <button type="button" onClick={() => approveSeller(seller._id)} className="flex items-center gap-1.5 rounded-xl bg-jade/10 px-3 py-1.5 text-xs font-semibold text-jade transition-colors hover:bg-jade/20">
                            <CheckCircle size={13} /> Approve
                          </button>
                        )}
                        <button type="button" onClick={() => deleteUser(seller._id, seller.name)} className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {sellers.length === 0 && (
                    <div className="py-16 text-center text-muted-foreground">No sellers registered yet</div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {tab === "Delivery" && (
            <motion.div key="delivery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <div className="flex items-center gap-2">
                  <UserPlus size={18} className="text-primary" />
                  <h2 className="font-display text-lg font-bold text-foreground">Create Delivery Partner</h2>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">Creates an active delivery-only account. The initial password is never displayed again.</p>

                <form onSubmit={createDeliveryPartner} className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                  {[
                    ["name", "Full name", "text"],
                    ["email", "Email address", "email"],
                    ["phone", "10-digit phone", "tel"],
                    ["password", "Initial password", "password"],
                  ].map(([field, placeholder, type]) => (
                    <input
                      key={field}
                      required
                      type={type}
                      minLength={field === "password" ? 6 : undefined}
                      pattern={field === "phone" ? "[0-9]{10}" : undefined}
                      value={partnerForm[field]}
                      onChange={(event) => setPartnerForm((current) => ({ ...current, [field]: event.target.value }))}
                      placeholder={placeholder}
                      className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                    />
                  ))}
                  <button type="submit" disabled={isCreatingPartner} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50 xl:col-span-4">
                    {isCreatingPartner ? "Creating..." : "Create Delivery Partner"}
                  </button>
                </form>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-6 py-4">
                  <div>
                    <h2 className="font-display text-lg font-bold text-foreground">Delivery Partners ({partners.length})</h2>
                    <p className="text-sm text-muted-foreground">{stats?.activeDeliveryPartners ?? 0} active and available for assignment</p>
                  </div>
                </div>
                <div className="divide-y divide-border">
                  {partners.map((partner) => (
                    <div key={partner._id} className="flex flex-col gap-3 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex items-center gap-3">
                        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${partner.isActive ? "bg-jade/10 text-jade" : "bg-muted text-muted-foreground"}`}>
                          <Bike size={20} />
                        </span>
                        <div>
                          <p className="font-semibold text-foreground">{partner.name}</p>
                          <p className="text-sm text-muted-foreground">{partner.email} · {partner.phone}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="rounded-full bg-muted px-2.5 py-1 font-medium text-muted-foreground">{partner.assignmentCount || 0} active assignments</span>
                        <span className={`rounded-full px-2.5 py-1 font-bold ${partner.isActive ? "bg-jade/10 text-jade" : "bg-destructive/10 text-destructive"}`}>
                          {partner.isActive ? "Active" : "Inactive"}
                        </span>
                        <button type="button" onClick={() => setPartnerStatus(partner)} className="rounded-xl border border-border px-3 py-1.5 font-semibold text-muted-foreground hover:border-primary/40 hover:text-primary">
                          {partner.isActive ? "Deactivate" : "Activate"}
                        </button>
                      </div>
                    </div>
                  ))}
                  {partners.length === 0 && <div className="py-12 text-center text-muted-foreground">No delivery partners yet</div>}
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                <div className="border-b border-border px-6 py-4">
                  <div className="flex items-center gap-2">
                    <PackageCheck size={18} className="text-primary" />
                    <h2 className="font-display text-lg font-bold text-foreground">Eligible Delivery Orders</h2>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">Delivered and cancelled orders are intentionally excluded.</p>
                </div>
                <div className="divide-y divide-border">
                  {deliveryOrders.map((order) => {
                    const selectedPartnerId = assignmentByOrder[order._id] || order.deliveryPartner?._id || "";
                    return (
                      <div key={order._id} className="flex flex-col gap-4 px-6 py-4 xl:flex-row xl:items-center xl:justify-between">
                        <div>
                          <p className="font-semibold text-foreground">Order {String(order._id).slice(-8)}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{order.status} · {order.deliveryOption} delivery · Rs. {order.total}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {order.deliveryPartner ? `Currently assigned to ${order.deliveryPartner.name}` : "Unassigned"}
                          </p>
                        </div>
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                          <select
                            value={selectedPartnerId}
                            onChange={(event) => setAssignmentByOrder((current) => ({ ...current, [order._id]: event.target.value }))}
                            className="min-w-56 rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary"
                          >
                            <option value="">Select active partner</option>
                            {partners.filter((partner) => partner.isActive).map((partner) => (
                              <option key={partner._id} value={partner._id}>{partner.name} ({partner.assignmentCount || 0} active)</option>
                            ))}
                          </select>
                          <button type="button" onClick={() => assignOrder(order)} disabled={!selectedPartnerId} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
                            {order.deliveryPartner ? "Reassign" : "Assign"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  {deliveryOrders.length === 0 && <div className="py-12 text-center text-muted-foreground">No eligible orders need assignment</div>}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
};

export default AdminDashboard;
