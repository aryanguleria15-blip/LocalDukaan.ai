
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Pencil,
  Plus,
  Package,
  Settings,
  LogOut,
  Mail,
  Phone,
  Store as StoreIcon,
  Crown,
  Gift,
  Heart,
} from "lucide-react";
import toast from "react-hot-toast";

import initialPaymentMethods from "@/data/paymentMethodsData";
import stores from "../Stores/storesData";
import AddressCard from "@/components/common/AddressCard";
import PaymentCard from "@/components/common/PaymentCard";
import StoreCard from "../Stores/StoreCard";
import FormField from "@/components/common/FormField";
import { Button } from "@/components/ui/button";
import { useCommerce } from "@/hooks/useCommerce";
import { useAuth } from "@/hooks/useAuth";
import api, { apiMessage } from "@/services/api";

const EMPTY_ADDRESS = {
  label: "",
  name: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  pincode: "",
};

const SAVED_STORE_IDS = [1, 2];

const Profile = () => {
  const navigate = useNavigate();
  const { user, setUser, logout } = useAuth();

  const {
    isPremium,
    activatePremium,
    vouchers,
    recentlyViewed,
    wishlistCount,
  } = useCommerce();

  const [addresses, setAddresses] = useState(() => user?.addresses || []);

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState(EMPTY_ADDRESS);
  const [paymentMethods, setPaymentMethods] = useState(initialPaymentMethods);
  const [orderCount, setOrderCount] = useState(null);

  const savedStores = stores.filter((store) =>
    SAVED_STORE_IDS.includes(store.id)
  );

  useEffect(() => {
    api.get("/orders")
      .then(({ data }) => setOrderCount(Array.isArray(data.orders) ? data.orders.length : 0))
      .catch(() => setOrderCount(null));
  }, []);

  const initials = (user?.name || "User")
    .split(" ")
    .map((part) => part[0])
    .join("");

  const handleAddAddress = async (event) => {
    event.preventDefault();

    const required = [
      "label",
      "name",
      "phone",
      "line1",
      "city",
      "state",
      "pincode",
    ];

    if (required.some((field) => !newAddress[field].trim())) {
      toast.error("Please fill in all required fields");
      return;
    }

    try {
      const { data } = await api.post("/users/me/addresses", newAddress);
      const address = data.address;
      setAddresses((current) => [...current, address]);
      setUser((current) => ({ ...current, addresses: [...(current?.addresses || []), address] }));
      setNewAddress(EMPTY_ADDRESS);
      setShowAddressForm(false);
      toast.success("Address added");
    } catch (error) {
      toast.error(apiMessage(error, "Unable to save this address."));
    }
  };

  const handleDeleteAddress = async (id) => {
    try {
      await api.delete(`/users/me/addresses/${id}`);
      setAddresses((current) => current.filter((address) => String(address._id || address.id) !== String(id)));
      setUser((current) => ({ ...current, addresses: (current?.addresses || []).filter((address) => String(address._id || address.id) !== String(id)) }));
      toast("Address removed");
    } catch (error) {
      toast.error(apiMessage(error, "Unable to remove this address."));
    }
  };

  const handleDeletePayment = (id) => {
    setPaymentMethods((prev) =>
      prev.filter((method) => method.id !== id)
    );
    toast("Payment method removed");
  };

  const handleEditProfile = async () => {
    const name = window.prompt("Your name", user?.name || "");
    if (name === null) return;
    const phone = window.prompt("10-digit phone number", user?.phone || "");
    if (phone === null) return;

    try {
      const { data } = await api.patch("/users/me", { name: name.trim(), phone: phone.trim() });
      setUser(data.user);
      toast.success("Profile updated");
    } catch (error) {
      toast.error(apiMessage(error, "Unable to update your profile."));
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out");
    navigate("/", { replace: true });
  };

  return (
    <section className="min-h-screen bg-muted">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground">
          My Profile
        </h1>

        {/* User Profile */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-8 flex flex-col items-start gap-6 rounded-3xl border border-border bg-card p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-marigold text-xl font-semibold text-white shadow-glow-marigold">
              {initials}
            </span>

            <div>
              <p className="text-xl font-bold text-foreground">
                {user?.name || "Your account"}
              </p>

              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                <Mail size={14} />
                {user?.email}
              </p>

              <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                <Phone size={14} />
                {user?.phone ? `+91 ${user.phone}` : "Phone number not set"}
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            onClick={handleEditProfile}
            className="rounded-xl border-border"
          >
            <Pencil size={15} />
            Edit Profile
          </Button>
        </motion.div>

        {/* Premium and Rewards */}
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-violet/20 bg-gradient-to-br from-violet/15 to-card p-5 shadow-soft">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet text-white">
                  <Crown size={20} />
                </span>

                <div>
                  <p className="font-bold text-foreground">
                    LocalDukaan Premium
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {isPremium
                      ? "Premium ✓ · free delivery is active"
                      : "One membership. Everything local."}
                  </p>
                </div>
              </div>

              {!isPremium && (
                <Button
                  onClick={activatePremium}
                  className="rounded-xl bg-violet text-white hover:bg-violet/90"
                >
                  Get Premium
                </Button>
              )}
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              Free delivery, member vouchers, early deal access and smarter
              local recommendations. Membership activation is a frontend
              simulation.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Gift size={20} />
              </span>

              <div>
                <p className="font-bold text-foreground">
                  Rewards & Vouchers
                </p>
                <p className="text-sm text-muted-foreground">
                  {vouchers.filter((voucher) => voucher.status === "available").length}{" "}
                  available · order, earn, return, save
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              {vouchers.slice(0, 2).map((voucher) => (
                <div
                  key={voucher.id}
                  className="flex items-center justify-between rounded-xl bg-muted px-3 py-2 text-sm"
                >
                  <span className="font-semibold text-violet">
                    {voucher.code}
                  </span>
                  <span>{voucher.label}</span>
                </div>
              ))}

              {!vouchers.length && (
                <p className="rounded-xl bg-muted px-3 py-3 text-sm text-muted-foreground">
                  Complete an order to unlock your first reward.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Shortcuts */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            to="/orders"
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Package size={20} />
            </span>
            <div>
              <p className="font-semibold text-foreground">Order History</p>
              <p className="text-sm text-muted-foreground">
                {orderCount === null ? "View your orders" : `${orderCount} orders placed`}
              </p>
            </div>
          </Link>

          <Link
            to="/wishlist"
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
              <Heart size={20} />
            </span>
            <div>
              <p className="font-semibold text-foreground">Wishlist</p>
              <p className="text-sm text-muted-foreground">
                {wishlistCount} saved items
              </p>
            </div>
          </Link>

          <Link
            to="/settings"
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted text-muted-foreground">
              <Settings size={20} />
            </span>
            <div>
              <p className="font-semibold text-foreground">Settings</p>
              <p className="text-sm text-muted-foreground">
                Preferences & privacy
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5 text-left shadow-soft transition-all hover:-translate-y-0.5 hover:border-destructive/40 hover:shadow-card"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
              <LogOut size={20} />
            </span>
            <div>
              <p className="font-semibold text-foreground">Logout</p>
              <p className="text-sm text-muted-foreground">
                End your session
              </p>
            </div>
          </button>
        </div>

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <div className="mt-10">
            <h2 className="text-xl font-bold text-foreground">
              Recently Viewed
            </h2>

            <div className="mt-4 flex gap-3 overflow-x-auto pb-2">
              {recentlyViewed.slice(0, 5).map((item) => (
                <Link
                  key={item.id}
                  to={`/products/${item.id}`}
                  className="w-44 shrink-0 rounded-xl border border-border bg-card p-3 shadow-soft hover:border-primary/40"
                >
                  <p className="line-clamp-1 font-semibold text-foreground">
                    {item.name}
                  </p>
                  <p className="mt-1 text-sm text-primary">
                    ₹{item.price}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Saved Addresses */}
        <div className="mt-10">
          <h2 className="text-xl font-bold text-foreground">
            Saved Addresses
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {addresses.map((address) => (
              <AddressCard
                key={address._id || address.id}
                address={address}
                onEdit={() => toast("Edit address coming soon")}
                onDelete={handleDeleteAddress}
              />
            ))}
          </div>

          {!showAddressForm ? (
            <button
              type="button"
              onClick={() => setShowAddressForm(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border py-4 font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Plus size={18} />
              Add New Address
            </button>
          ) : (
            <form
              onSubmit={handleAddAddress}
              className="mt-4 space-y-4 rounded-2xl border border-border bg-card p-5"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  id="p-label"
                  label="Address Label"
                  value={newAddress.label}
                  onChange={(event) =>
                    setNewAddress({ ...newAddress, label: event.target.value })
                  }
                />

                <FormField
                  id="p-name"
                  label="Full Name"
                  value={newAddress.name}
                  onChange={(event) =>
                    setNewAddress({ ...newAddress, name: event.target.value })
                  }
                />
              </div>

              <FormField
                id="p-phone"
                label="Phone Number"
                type="tel"
                value={newAddress.phone}
                onChange={(event) =>
                  setNewAddress({ ...newAddress, phone: event.target.value })
                }
              />

              <FormField
                id="p-line1"
                label="Address Line 1"
                value={newAddress.line1}
                onChange={(event) =>
                  setNewAddress({ ...newAddress, line1: event.target.value })
                }
              />

              <FormField
                id="p-line2"
                label="Address Line 2"
                value={newAddress.line2}
                onChange={(event) =>
                  setNewAddress({ ...newAddress, line2: event.target.value })
                }
              />

              <div className="grid gap-4 sm:grid-cols-3">
                <FormField
                  id="p-city"
                  label="City"
                  value={newAddress.city}
                  onChange={(event) =>
                    setNewAddress({ ...newAddress, city: event.target.value })
                  }
                />

                <FormField
                  id="p-state"
                  label="State"
                  value={newAddress.state}
                  onChange={(event) =>
                    setNewAddress({ ...newAddress, state: event.target.value })
                  }
                />

                <FormField
                  id="p-pincode"
                  label="Pincode"
                  value={newAddress.pincode}
                  onChange={(event) =>
                    setNewAddress({
                      ...newAddress,
                      pincode: event.target.value,
                    })
                  }
                />
              </div>

              <div className="flex gap-3">
                <Button type="submit" className="rounded-xl px-6">
                  Save Address
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddressForm(false)}
                  className="rounded-xl border-border px-6"
                >
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* Saved Payment Methods */}
        <div className="mt-10">
          <h2 className="text-xl font-bold text-foreground">
            Saved Payment Methods
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {paymentMethods.map((method) => (
              <PaymentCard
                key={method.id}
                method={method}
                onDelete={handleDeletePayment}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => toast("Add payment method coming soon")}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border py-4 font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Plus size={18} />
            Add Payment Method
          </button>
        </div>

        {/* Saved Stores */}
        {savedStores.length > 0 && (
          <div className="mt-10">
            <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
              <StoreIcon size={20} className="text-primary" />
              Saved Stores
            </h2>

            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              {savedStores.map((store) => (
                <StoreCard key={store.id} store={store} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Profile;
