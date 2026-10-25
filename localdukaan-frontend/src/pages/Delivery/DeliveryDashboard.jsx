import { useCallback, useEffect, useRef, useState } from "react";
import {
  Bike,
  CheckCircle2,
  ClipboardList,
  Clock,
  MapPin,
  Navigation,
  PackageCheck,
  PackageX,
  Phone,
  RefreshCw,
  Route,
} from "lucide-react";

import Container from "@/components/common/Container";
import EmptyState from "@/components/common/EmptyState";
import StatusBadge from "@/components/common/StatusBadge";
import api, { apiMessage } from "@/services/api";
import { useAuth } from "@/hooks/useAuth";

const EMPTY_SUMMARY = {
  assigned: 0,
  inProgress: 0,
  completed: 0,
};

const formatDate = (value) => {
  if (!value) return "Assignment time unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Assignment time unavailable";
  }

  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

const formatAddress = (address = {}) =>
  [
    address.line1,
    address.line2,
    address.city,
    address.state,
    address.pincode,
  ]
    .filter(Boolean)
    .join(", ");

const itemSummary = (items = []) => {
  if (!items.length) return "Item details unavailable";

  const firstItem = items[0];
  const firstLabel = `${firstItem.name || "Item"} × ${
    firstItem.quantity || 1
  }`;

  return items.length === 1
    ? firstLabel
    : `${firstLabel} and ${items.length - 1} more`;
};

const SummaryCard = ({ icon: Icon, label, value }) => (
  <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
    <div className="flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon size={21} />
      </span>

      <div>
        <p className="text-2xl font-extrabold text-foreground">
          {value}
        </p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </div>
  </div>
);

const DeliveryDashboard = () => {
  const { user } = useAuth();

  const [orders, setOrders] = useState([]);
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GPS states
  const [sharingOrderId, setSharingOrderId] = useState(null);
  const [gpsError, setGpsError] = useState("");
  const [gpsMessage, setGpsMessage] = useState("");

  const watchIdRef = useRef(null);
  const lastSentAtRef = useRef(0);
  const activeOrderRef = useRef(null);
  const sendingRef = useRef(false);

  // Load assigned orders
  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await api.get(
        "/orders/delivery/assigned"
      );

      setOrders(
        Array.isArray(data.orders) ? data.orders : []
      );

      setSummary({
        ...EMPTY_SUMMARY,
        ...(data.summary || {}),
      });
    } catch (requestError) {
      setError(
        apiMessage(
          requestError,
          "Unable to load your assigned deliveries."
        )
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Stop GPS sharing
  const stopLocationSharing = useCallback(() => {
    if (
      watchIdRef.current !== null &&
      navigator.geolocation
    ) {
      navigator.geolocation.clearWatch(
        watchIdRef.current
      );

      watchIdRef.current = null;
    }

    activeOrderRef.current = null;
    sendingRef.current = false;

    setSharingOrderId(null);
    setGpsError("");
    setGpsMessage("Location sharing stopped.");
  }, []);

  // Start GPS sharing
  const startLocationSharing = useCallback((orderId) => {
    if (!navigator.geolocation) {
      setGpsError(
        "Your browser does not support GPS location."
      );
      setGpsMessage("");
      return;
    }

    if (!window.isSecureContext) {
      setGpsError(
        "GPS requires HTTPS or localhost. Open the app in a secure context."
      );
      setGpsMessage("");
      return;
    }

    // Stop previous tracking, if any
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(
        watchIdRef.current
      );

      watchIdRef.current = null;
    }

    setGpsError("");
    setGpsMessage("Requesting GPS permission...");

    activeOrderRef.current = orderId;
    lastSentAtRef.current = 0;
    sendingRef.current = false;

    setSharingOrderId(orderId);

    watchIdRef.current = navigator.geolocation.watchPosition(
      async (position) => {
        if (
          activeOrderRef.current !== orderId ||
          sendingRef.current
        ) {
          return;
        }

        const now = Date.now();

        // Send location at most once every 5 seconds
        if (now - lastSentAtRef.current < 5000) {
          return;
        }

        lastSentAtRef.current = now;
        sendingRef.current = true;

        try {
          await api.post(
            `/orders/${orderId}/tracking/location`,
            {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            }
          );

          if (activeOrderRef.current === orderId) {
            setGpsError("");
            setGpsMessage(
              "Your live location is being shared."
            );
          }
        } catch (requestError) {
          if (activeOrderRef.current === orderId) {
            setGpsError(
              apiMessage(
                requestError,
                "Unable to send your GPS location."
              )
            );
          }
        } finally {
          sendingRef.current = false;
        }
      },

      (geoError) => {
        if (activeOrderRef.current !== orderId) {
          return;
        }

        const messages = {
          1: "Location permission denied. Allow location access in your browser.",
          2: "GPS location is currently unavailable. Try again outdoors.",
          3: "GPS request timed out. Please try again.",
        };

        setGpsError(
          messages[geoError.code] ||
            "Unable to access your location."
        );

        setGpsMessage("");

        if (geoError.code === 1) {
          if (watchIdRef.current !== null) {
            navigator.geolocation.clearWatch(
              watchIdRef.current
            );

            watchIdRef.current = null;
          }

          activeOrderRef.current = null;
          setSharingOrderId(null);
        }
      },

      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 15000,
      }
    );
  }, []);

  // Fetch orders on page load
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadDashboard();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [loadDashboard]);

  // Clean up GPS watcher when component unmounts
  useEffect(() => {
    return () => {
      if (
        watchIdRef.current !== null &&
        navigator.geolocation
      ) {
        navigator.geolocation.clearWatch(
          watchIdRef.current
        );
      }
    };
  }, []);

  // Loading screen
  if (loading) {
    return (
      <main className="min-h-screen bg-muted">
        <Container className="flex min-h-[60vh] items-center justify-center gap-3">
          <RefreshCw className="animate-spin text-primary" />

          <p className="font-medium">
            Loading your delivery dashboard...
          </p>
        </Container>
      </main>
    );
  }

  // Error screen
  if (error && orders.length === 0) {
    return (
      <main className="min-h-screen bg-muted">
        <Container className="flex min-h-[60vh] max-w-2xl flex-col items-center justify-center gap-4 text-center">
          <PackageX
            size={42}
            className="text-destructive"
          />

          <h1 className="text-2xl font-extrabold">
            Could not load deliveries
          </h1>

          <p className="text-muted-foreground">{error}</p>

          <button
            type="button"
            onClick={loadDashboard}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white"
          >
            <RefreshCw size={17} />
            Try again
          </button>
        </Container>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-muted">
      <Container className="max-w-6xl py-8 sm:py-10">
        {/* Dashboard heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <Bike size={16} />
              Delivery Partner
            </div>

            <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Delivery Dashboard
            </h1>

            <p className="mt-2 text-muted-foreground">
              {user?.name
                ? `Hello, ${user.name}. `
                : ""}
              View the orders currently assigned to you.
            </p>
          </div>

          <button
            type="button"
            onClick={loadDashboard}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Dashboard summary */}
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <SummaryCard
            icon={ClipboardList}
            label="Active assignments"
            value={summary.assigned}
          />

          <SummaryCard
            icon={Route}
            label="In progress"
            value={summary.inProgress}
          />

          <SummaryCard
            icon={CheckCircle2}
            label="Completed"
            value={summary.completed}
          />
        </div>

        {/* Dashboard error */}
        {error && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
          >
            {error}
          </div>
        )}

        {/* GPS STATUS DISPLAY */}
        {(gpsError || gpsMessage) && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 rounded-xl border border-border bg-card p-4 text-sm"
          >
            {gpsError ? (
              <p className="font-medium text-destructive">
                GPS Error: {gpsError}
              </p>
            ) : (
              <p className="font-medium text-primary">
                GPS Status: {gpsMessage}
              </p>
            )}
          </div>
        )}

        {/* Assigned orders */}
        <section className="mt-8">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-foreground">
                Assigned orders
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Only orders currently assigned to your account are shown.
              </p>
            </div>

            <span className="rounded-full bg-card px-3 py-1.5 text-sm font-semibold text-muted-foreground shadow-soft">
              {orders.length} total
            </span>
          </div>

          {orders.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-border bg-card shadow-soft">
              <EmptyState
                icon={PackageCheck}
                title="No assigned deliveries"
                description="Newly assigned orders will appear here automatically."
              />
            </div>
          ) : (
            <div className="mt-6 grid gap-5">
              {orders.map((order) => {
                const isSharing =
                  sharingOrderId === order._id;

                const isFinished = [
                  "Delivered",
                  "Cancelled",
                ].includes(order.status);

                return (
                  <article
                    key={order._id}
                    className="rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6"
                  >
                    {/* Order heading */}
                    <div className="flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Order
                        </p>

                        <h3 className="mt-1 font-mono text-lg font-bold text-foreground">
                          #{String(order._id).slice(-8)}
                        </h3>

                        <p className="mt-1 text-sm text-muted-foreground">
                          Assigned {formatDate(order.assignedAt)}
                        </p>
                      </div>

                      <StatusBadge status={order.status} />
                    </div>

                    {/* Order details */}
                    <div className="grid gap-6 pt-5 lg:grid-cols-3">
                      <div>
                        <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                          <PackageCheck
                            size={16}
                            className="text-primary"
                          />
                          Items
                        </div>

                        <p className="mt-2 text-sm text-muted-foreground">
                          {itemSummary(order.items)}
                        </p>

                        {order.deliveryOption && (
                          <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            {order.deliveryOption} delivery
                          </p>
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                          <MapPin
                            size={16}
                            className="text-primary"
                          />
                          Delivery address
                        </div>

                        <p className="mt-2 text-sm text-muted-foreground">
                          {formatAddress(order.address) ||
                            "Address unavailable"}
                        </p>

                        {order.address?.label && (
                          <p className="mt-1 text-xs text-muted-foreground">
                            {order.address.label}
                          </p>
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                          <Phone
                            size={16}
                            className="text-primary"
                          />
                          Customer contact
                        </div>

                        <p className="mt-2 text-sm font-medium text-foreground">
                          {order.address?.name || "Customer"}
                        </p>

                        {order.address?.phone ? (
                          <a
                            href={`tel:${order.address.phone}`}
                            className="mt-1 inline-block text-sm font-semibold text-primary hover:underline"
                          >
                            {order.address.phone}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm text-muted-foreground">
                            Phone unavailable
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Order created time */}
                    <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-sm text-muted-foreground">
                      <Clock size={15} />
                      Created {formatDate(order.createdAt)}
                    </div>

                    {/* GPS controls */}
                    <div className="mt-5 flex flex-wrap gap-3">
                      {isSharing ? (
                        <button
                          type="button"
                          onClick={stopLocationSharing}
                          className="inline-flex items-center gap-2 rounded-xl border border-destructive/30 px-4 py-2.5 font-semibold text-destructive transition-colors hover:bg-destructive/5"
                        >
                          <Navigation size={16} />
                          Stop Location Sharing
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={isFinished}
                          onClick={() =>
                            startLocationSharing(order._id)
                          }
                          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Navigation size={16} />
                          Start Live GPS
                        </button>
                      )}

                      {isFinished && (
                        <span className="self-center text-sm text-muted-foreground">
                          GPS sharing is unavailable for completed or cancelled orders.
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </Container>
    </main>
  );
};

export default DeliveryDashboard;