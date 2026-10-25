
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import {
  PackageSearch,
  ShoppingBag,
  RefreshCw,
} from "lucide-react";

import OrderCard from "@/components/common/OrderCard";
import EmptyState from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Container from "@/components/common/Container";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const ACTIVE_STATUSES = [
  "Confirmed",
  "Processing",
  "Picked Up",
  "Out for Delivery",
];

const TABS = [
  { value: "current", label: "Current Orders" },
  { value: "past", label: "Past Orders" },
];

const pageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 18,
    },
  },
};

const getAuthToken = () => {
  const tokenKeys = [
    "localdukaan-token",
    "token",
    "accessToken",
    "authToken",
    "access_token",
  ];

  for (const key of tokenKeys) {
    const token = localStorage.getItem(key);
    if (token) return token;
  }

  for (const key of ["user", "auth", "authUser"]) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "null");
      const token = value?.token || value?.accessToken;

      if (token) return token;
    } catch {
      // Ignore invalid JSON.
    }
  }

  return null;
};

const LoadingSkeleton = () => (
  <div className="space-y-5" role="status" aria-label="Loading orders">
    {[1, 2, 3].map((item) => (
      <motion.div
        key={item}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: item * 0.08, duration: 0.3 }}
        className="overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-soft"
      >
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 shrink-0 animate-pulse rounded-xl bg-muted" />

          <div className="flex-1 space-y-3">
            <div className="h-4 w-2/5 animate-pulse rounded-md bg-muted" />
            <div className="h-3 w-3/5 animate-pulse rounded-md bg-muted" />
            <div className="h-3 w-1/3 animate-pulse rounded-md bg-muted" />
          </div>

          <div className="h-6 w-20 animate-pulse rounded-full bg-muted" />
        </div>

        <div className="mt-5 h-px bg-border" />

        <div className="mt-4 flex items-center justify-between">
          <div className="h-4 w-24 animate-pulse rounded-md bg-muted" />
          <div className="h-9 w-24 animate-pulse rounded-xl bg-muted" />
        </div>
      </motion.div>
    ))}
    <span className="sr-only">Loading your orders...</span>
  </div>
);

const Orders = () => {
  const [tab, setTab] = useState("current");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = getAuthToken();

      const headers = {
        Accept: "application/json",
      };

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await fetch(`${API_URL}/orders`, {
        method: "GET",
        headers,
        credentials: "include",
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          throw new Error("Please log in again to view your orders.");
        }

        throw new Error(
          data.message || `Failed to fetch orders (${response.status}).`
        );
      }

      if (!Array.isArray(data.orders)) {
        throw new Error("The server returned an invalid orders response.");
      }

      setOrders(
        data.orders.map((order) => ({
          ...order,
          id: order._id,
          orderId: order._id,
        }))
      );
    } catch (err) {
      setError(
        err.message || "Unable to load your orders. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const filteredOrders = useMemo(
    () =>
      orders.filter((order) =>
        tab === "current"
          ? ACTIVE_STATUSES.includes(order.status)
          : !ACTIVE_STATUSES.includes(order.status)
      ),
    [orders, tab]
  );

  return (
    <motion.section
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-muted"
    >
      <Container className="max-w-5xl py-10">
        {/* Page heading */}
        <motion.div variants={itemVariants}>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Purchases
          </p>

          <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Your Orders
          </h1>

          <p className="mt-2 text-muted-foreground">
            Track, reorder, or review your past purchases.
          </p>
        </motion.div>

        {/* Animated tabs */}
        <LayoutGroup>
          <motion.div
            variants={itemVariants}
            className="mt-8 inline-flex rounded-xl border border-border bg-card p-1 shadow-soft"
          >
            {TABS.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setTab(item.value)}
                className={cn(
                  "relative rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5",
                  tab === item.value
                    ? "text-white"
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                {tab === item.value && (
                  <motion.span
                    layoutId="active-order-tab"
                    className="absolute inset-0 rounded-lg bg-gradient-marigold shadow-glow-marigold"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </motion.div>
        </LayoutGroup>

        {/* Orders list */}
        <div className="mt-6">
          {loading ? (
            <LoadingSkeleton />
          ) : error ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-border bg-card px-6 py-12 text-center shadow-soft"
            >
              <PackageSearch
                className="mx-auto mb-4 text-destructive"
                size={36}
              />

              <h2 className="text-lg font-bold text-foreground">
                Couldn't load orders
              </h2>

              <p className="mt-2 text-sm text-muted-foreground">
                {error}
              </p>

              <Button
                type="button"
                onClick={fetchOrders}
                className="mt-5 rounded-xl px-6"
              >
                <RefreshCw size={16} className="mr-2" />
                Try Again
              </Button>
            </motion.div>
          ) : filteredOrders.length === 0 ? (
            <motion.div
              key={`empty-${tab}`}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.35 }}
            >
              <EmptyState
                icon={tab === "current" ? PackageSearch : ShoppingBag}
                title={
                  tab === "current"
                    ? "No active orders"
                    : "No past orders yet"
                }
                description={
                  tab === "current"
                    ? "Orders you place will show up here while they're on the way."
                    : "Your delivered and cancelled orders will appear here."
                }
                action={
                  <Button
                    render={<Link to="/products" />}
                    className="rounded-xl px-6 py-5"
                  >
                    Start Shopping
                  </Button>
                }
              />
            </motion.div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -8 }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.09 },
                  },
                }}
                className="space-y-5"
              >
                {filteredOrders.map((order) => (
                  <motion.div
                    key={order._id}
                    layout
                    variants={itemVariants}
                    whileHover={{
                      y: -3,
                      transition: { duration: 0.2 },
                    }}
                    className="rounded-2xl"
                  >
                    <OrderCard
                      order={order}
                      total={Number(order.total ?? 0)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </Container>
    </motion.section>
  );
};

export default Orders;
