import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Package,
  Clock3,
  ArrowRight,
  Gift,
  Ticket,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import Container from "@/components/common/Container";

const OrderSuccess = () => {
  const { state } = useLocation();

  const orderId = state?.localOrderId ?? state?.orderId ?? null;
  const eta = state?.eta ?? "Estimated delivery will be updated soon";
  const total = state?.total;
  const voucher = state?.voucher;
  const stores = Array.isArray(state?.stores) ? state.stores : [];

  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-background">
      {/* Background decorations */}
      <div className="pointer-events-none absolute left-1/4 top-0 h-96 w-96 -translate-y-1/2 rounded-full bg-jade/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 translate-y-1/2 rounded-full bg-marigold/10 blur-3xl" />

      <Container className="flex flex-col items-center py-16 text-center">
        {/* Success icon */}
        <motion.div
          initial={{ scale: 0.4, opacity: 0, rotate: -10 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 14 }}
          className="flex h-24 w-24 items-center justify-center rounded-full bg-jade/15 text-jade"
        >
          <CheckCircle2 size={56} strokeWidth={1.5} />
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mt-8 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
        >
          Your order is confirmed.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="mt-3 max-w-md text-lg text-muted-foreground"
        >
          Thanks for shopping local. Your basket is being prepared, and your
          next local discovery just got more rewarding.
        </motion.p>

        {/* Order details */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="mt-8 flex w-full max-w-md flex-col divide-y divide-border rounded-2xl border border-border bg-card shadow-soft"
        >
          <div className="flex items-center justify-between gap-4 px-6 py-4">
            <span className="flex items-center gap-2 text-muted-foreground">
              <Package size={16} />
              Order ID
            </span>

            <span className="break-all text-right font-semibold text-foreground">
              {orderId || "Order ID unavailable"}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 px-6 py-4">
            <span className="flex items-center gap-2 text-muted-foreground">
              <Clock3 size={16} />
              Estimated Delivery
            </span>

            <span className="text-right font-semibold text-foreground">
              {eta}
            </span>
          </div>

          {typeof total === "number" && (
            <div className="flex items-center justify-between gap-4 px-6 py-4">
              <span className="text-muted-foreground">Amount Paid</span>

              <span className="font-semibold text-primary">
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>
          )}

          {stores.length > 0 && (
            <div className="px-6 py-4 text-left">
              <span className="text-sm text-muted-foreground">
                Local stores
              </span>

              <p className="mt-1 font-semibold text-foreground">
                {stores.join(" · ")}
              </p>
            </div>
          )}
        </motion.div>

        {/* Voucher */}
        {voucher && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.36, duration: 0.4 }}
            className="mt-5 w-full max-w-md rounded-2xl border border-violet/25 bg-gradient-to-br from-violet/15 to-card p-5 text-left shadow-soft"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet text-white">
                <Gift size={20} />
              </span>

              <div>
                <p className="font-bold text-foreground">
                  Reward unlocked!
                </p>

                <p className="text-sm text-muted-foreground">
                  You earned a LocalDukaan voucher for your next order.
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-dashed border-violet/30 bg-card/70 px-4 py-3">
              <span className="inline-flex items-center gap-2 break-all font-bold text-violet">
                <Ticket size={16} />
                {voucher.code}
              </span>

              <span className="text-right text-sm font-semibold text-foreground">
                {voucher.label}
              </span>
            </div>

            <p className="mt-3 text-xs text-muted-foreground">
              Min. order ₹{voucher.minOrder} · valid for 30 days · find it in
              Rewards & Vouchers.
            </p>
          </motion.div>
        )}

        {/* Navigation buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            render={<Link to="/products" />}
            size="lg"
            className="rounded-xl bg-gradient-marigold px-8 py-6 text-base font-semibold text-white shadow-glow-marigold hover:shadow-lifted"
          >
            Continue Shopping
          </Button>

          <Button
            render={<Link to="/orders" />}
            size="lg"
            variant="outline"
            className="rounded-xl border-border px-8 py-6 text-base font-semibold"
          >
            View Orders
            <ArrowRight size={18} />
          </Button>
        </motion.div>
      </Container>
    </section>
  );
};

export default OrderSuccess;
