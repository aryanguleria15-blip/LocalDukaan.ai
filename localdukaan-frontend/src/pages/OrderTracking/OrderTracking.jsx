
import { useCallback, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { io } from "socket.io-client";
import {
  MapPin, Phone, Star, Bike, Navigation,
  PackageX, Clock, RefreshCw
} from "lucide-react";
import {
  MapContainer, TileLayer, Marker, Popup
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import Breadcrumb from "@/components/common/Breadcrumb";
import StatusBadge from "@/components/common/StatusBadge";
import EmptyState from "@/components/common/EmptyState";
import { Button } from "@/components/ui/button";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/$/, "");

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL ||
  API_URL.replace(/\/api$/, "");

const STEPS = [
  "Confirmed",
  "Processing",
  "Picked Up",
  "Out for Delivery",
  "Delivered",
];

const deliveryIcon = L.divIcon({
  className: "",
  html: `<div style="background:#16a34a;color:white;border:3px solid white;border-radius:50%;width:42px;height:42px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 12px #0004;font-size:20px">🛵</div>`,
  iconSize: [42, 42],
  iconAnchor: [21, 21],
});

const formatDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        hour: "numeric",
        minute: "2-digit",
      });
};

const OrderTracking = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [connection, setConnection] = useState("connecting");

  const token = localStorage.getItem("localdukaan-token");

  const loadOrder = useCallback(async () => {
    if (!token) {
      setError("Please log in to track your order.");
      setLoading(false);
      return;
    }

    try {
      setError("");

      const response = await fetch(`${API_URL}/orders/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load this order.");
      }

      const result = data.order || data.data?.order || data.data || data;
      setOrder(result);
    } catch (err) {
      setError(err.message || "Unable to load this order.");
    } finally {
      setLoading(false);
    }
  }, [id, token]);

  useEffect(() => {
    loadOrder();
  }, [loadOrder]);

  useEffect(() => {
    if (!token || !id) return;

    const socket = io(SOCKET_URL, {
      auth: { token },
      transports: ["websocket", "polling"],
    });

    socket.on("connect", () => {
      setConnection("connected");

      socket.emit("tracking:join", { orderId: id }, (result) => {
        if (!result?.success) {
          setConnection("unauthorized");
          setError(result?.message || "Cannot access this tracking room.");
        }
      });
    });

    socket.on("disconnect", () => setConnection("disconnected"));
    socket.on("connect_error", () => setConnection("disconnected"));

    socket.on("tracking:update", (update) => {
      setOrder((current) => {
        if (!current) return current;

        return {
          ...current,
          ...(update.status ? { status: update.status } : {}),
          ...(update.statusHistory
            ? { statusHistory: update.statusHistory }
            : {}),
          ...(update.tracking
            ? { tracking: { ...current.tracking, ...update.tracking } }
            : {}),
        };
      });
    });

    return () => socket.disconnect();
  }, [id, token]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center gap-3">
        <RefreshCw className="animate-spin" />
        <p>Loading your order...</p>
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center gap-4 px-6 text-center">
        <PackageX size={42} />
        <h1 className="text-2xl font-bold">Unable to load order</h1>
        <p className="text-muted-foreground">{error}</p>
        <Button onClick={loadOrder}>Try again</Button>
        <Link to="/orders" className="underline">View all orders</Link>
      </div>
    );
  }

  if (!order) return null;

  const orderId = order._id || order.id || id;
  const status = order.status || "Confirmed";
  const tracking = order.tracking || {};
  const latitude = tracking.latitude;
  const longitude = tracking.longitude;
  const hasLocation =
    Number.isFinite(Number(latitude)) &&
    Number.isFinite(Number(longitude)) &&
    latitude !== null &&
    longitude !== null;

  const history = order.statusHistory || [];
  const currentIndex = STEPS.indexOf(status);

  const items = order.items || [];
  const total = Number(order.total ?? order.totalAmount ?? 0);
  const address = typeof order.address === "string"
    ? order.address
    : [
        order.address?.name || order.address?.fullName,
        order.address?.line1 || order.address?.addressLine1 || order.address?.street,
        order.address?.line2 || order.address?.addressLine2,
        order.address?.city,
        order.address?.state,
        order.address?.pincode || order.address?.postalCode,
      ].filter(Boolean).join(", ");

  if (status === "Cancelled") {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center px-6">
        <EmptyState
          icon={PackageX}
          title={`Order ${orderId} was cancelled`}
          description="This order will not be delivered."
          action={
            <Button render={<Link to="/orders" />} className="rounded-xl px-6 py-5">
              Back to Orders
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-muted">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <Breadcrumb items={[
          { label: "Orders", to: "/orders" },
          { label: String(orderId) },
        ]} />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Track Order {String(orderId).slice(-8)}
          </h1>
          <StatusBadge status={status} />
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>
        )}

        <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <span className={`h-2 w-2 rounded-full ${
            connection === "connected" ? "bg-green-500" : "bg-amber-500"
          }`} />
          {connection === "connected"
            ? "Live connection connected"
            : connection === "unauthorized"
              ? "Tracking access denied"
              : "Connecting to live tracking..."}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft"
            >
              <div className="flex items-center justify-between p-5">
                <div>
                  <h2 className="font-bold">Delivery location</h2>
                  <p className="text-sm text-muted-foreground">
                    {hasLocation
                      ? `Updated ${formatDate(tracking.lastUpdatedAt) || "recently"}`
                      : "Waiting for the delivery partner's GPS"}
                  </p>
                </div>
                <Navigation className="text-primary" />
              </div>

              {hasLocation ? (
                <MapContainer
                  center={[Number(latitude), Number(longitude)]}
                  zoom={15}
                  scrollWheelZoom={false}
                  className="h-72 w-full"
                  key={`${latitude}-${longitude}`}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker
                    position={[Number(latitude), Number(longitude)]}
                    icon={deliveryIcon}
                  >
                    <Popup>Delivery partner's latest location</Popup>
                  </Marker>
                </MapContainer>
              ) : (
                <div className="flex h-56 flex-col items-center justify-center gap-3 bg-muted px-6 text-center">
                  <MapPin size={32} className="text-primary" />
                  <p className="font-semibold">Location not available yet</p>
                  <p className="max-w-sm text-sm text-muted-foreground">
                    The map will appear after your assigned delivery partner
                    shares their location.
                  </p>
                </div>
              )}

              <div className="flex items-center gap-3 p-5">
                <Clock className="text-primary" />
                <div>
                  <p className="font-semibold">
                    {Number.isFinite(Number(tracking.etaMinutes)) &&
                    tracking.etaMinutes !== null
                      ? `Estimated arrival in ${tracking.etaMinutes} minutes`
                      : "Delivery ETA pending"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    ETA appears when the backend provides an estimate.
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
              <h2 className="text-lg font-bold">Order Progress</h2>
              <div className="mt-6 space-y-5">
                {STEPS.map((step, index) => {
                  const entry = history.find((item) => item.status === step);
                  const done = currentIndex >= 0 && index < currentIndex;
                  const active = step === status;

                  return (
                    <div key={step} className="flex gap-3">
                      <div className={`mt-1 h-3 w-3 shrink-0 rounded-full ${
                        done || active ? "bg-primary" : "bg-muted-foreground/30"
                      }`} />
                      <div>
                        <p className={`font-medium ${
                          active ? "text-primary" : "text-foreground"
                        }`}>{step}</p>
                        {entry?.timestamp && (
                          <p className="text-sm text-muted-foreground">
                            {formatDate(entry.timestamp)}
                          </p>
                        )}
                        {entry?.note && (
                          <p className="text-sm text-muted-foreground">{entry.note}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
              <h2 className="text-lg font-bold">Items in this order</h2>
              <div className="mt-4 space-y-3">
                {items.map((item, index) => (
                  <div key={item._id || item.id || index}
                    className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-medium">{item.name || item.productName || "Product"}</p>
                      <p className="text-sm text-muted-foreground">
                        Qty {item.quantity || 1}
                      </p>
                    </div>
                    <span className="font-semibold">
                      ₹{Number(item.price || 0) * Number(item.quantity || 1)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                <span className="font-semibold">Total</span>
                <span className="text-lg font-bold text-primary">₹{total}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <h2 className="text-lg font-bold">Delivery Partner</h2>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 font-bold text-primary">
                  <Bike />
                </span>
                <div>
                  <p className="font-semibold">
                    {order.deliveryPartner?.name || "Awaiting assignment"}
                  </p>
                  <p className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star size={13} className="fill-yellow-400 text-yellow-400" />
                    Delivery partner details
                  </p>
                </div>
              </div>

              {order.deliveryPartner?.phone && (
                <a
                  href={`tel:${order.deliveryPartner.phone}`}
                  className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-primary py-3 font-semibold text-white"
                >
                  <Phone size={16} /> Contact Delivery Partner
                </a>
              )}
            </div>

            <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
              <h2 className="text-lg font-bold">Delivery Address</h2>
              <div className="mt-4 flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin size={17} className="mt-0.5 shrink-0 text-primary" />
                <p>{address || "Address unavailable"}</p>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                Payment: {order.paymentMethod || "Not specified"} · {order.paymentStatus || "Status unavailable"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderTracking;
