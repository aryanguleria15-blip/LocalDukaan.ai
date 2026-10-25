import { useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Zap, Truck, Plus, MapPin } from "lucide-react";
import toast from "react-hot-toast";

import { FREE_DELIVERY_THRESHOLD, DELIVERY_FEE, EXPRESS_DELIVERY_FEE, TAX_RATE } from "../Cart/cartData";
import initialPaymentMethods from "@/data/paymentMethodsData";
import Stepper from "@/components/common/Stepper";
import AddressCard from "@/components/common/AddressCard";
import PaymentCard from "@/components/common/PaymentCard";
import PriceSummary from "@/components/common/PriceSummary";
import CouponCard from "@/components/common/CouponCard";
import FormField from "@/components/common/FormField";
import { productImageFallback } from "@/lib/productImageFallback";
import { getProductImageVariantStyle } from "@/lib/productImageVariant";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCommerce } from "@/hooks/useCommerce";
import { useAuth } from "@/hooks/useAuth";
import api, { apiMessage } from "@/services/api";

const STEPS = ["Address", "Delivery", "Payment", "Review"];

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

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

const Checkout = () => {
  const navigate = useNavigate();
  const { cart: cartItems, isPremium, vouchers, completeOrder, redeemVoucher } = useCommerce();
  const { user, setUser } = useAuth();
  const [step, setStep] = useState(0);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const [addresses, setAddresses] = useState(() => user?.addresses || []);
  const [selectedAddressId, setSelectedAddressId] = useState(() => {
    const savedAddresses = user?.addresses || [];
    const selected = savedAddresses.find((address) => address.isDefault) || savedAddresses[0];
    return selected?._id || selected?.id;
  });
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState(EMPTY_ADDRESS);

  const [deliveryOption, setDeliveryOption] = useState("standard");

  const [paymentMethods] = useState(initialPaymentMethods);
  const [selectedPaymentId, setSelectedPaymentId] = useState(
    initialPaymentMethods.find((method) => method.isDefault)?.id ?? initialPaymentMethods[0]?.id
  );

  const [discount, setDiscount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );
  const deliveryFee = isPremium ? 0 : deliveryOption === "express"
    ? EXPRESS_DELIVERY_FEE
    : subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : DELIVERY_FEE;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = Math.max(0, subtotal - discount + deliveryFee + tax);

  const selectedAddress = addresses.find((address) => String(address._id || address.id) === String(selectedAddressId));
  const selectedPayment = paymentMethods.find((method) => method.id === selectedPaymentId);

  const handleAddAddress = async (event) => {
    event.preventDefault();
    const required = ["label", "name", "phone", "line1", "city", "state", "pincode"];
    const missing = required.some((field) => !newAddress[field].trim());
    if (missing) {
      toast.error("Please fill in all required fields");
      return;
    }
    try {
      const { data } = await api.post("/users/me/addresses", newAddress);
      const address = data.address;
      setAddresses((current) => [...current, address]);
      setUser((current) => ({ ...current, addresses: [...(current?.addresses || []), address] }));
      setSelectedAddressId(address._id || address.id);
      setNewAddress(EMPTY_ADDRESS);
      setShowAddressForm(false);
      toast.success("Address added");
    } catch (error) {
      toast.error(apiMessage(error, "Unable to save this address."));
    }
  };

  const canContinue = [Boolean(selectedAddressId), true, Boolean(selectedPaymentId), true][step];

  const handlePlaceOrder = async () => {
    if (!localStorage.getItem("localdukaan-token")) {
      toast.error("Please sign in before placing an order.");
      navigate("/login");
      return;
    }

    if (!selectedAddress) {
      toast.error("Please select a delivery address.");
      return;
    }

    if (isProcessingPayment) return;
    setIsProcessingPayment(true);

    try {
      const { data } = await api.post("/orders", {
        items: cartItems,
        address: selectedAddress,
        deliveryOption,
        paymentMethod: selectedPayment?.type === "cod"
          ? "Cash on Delivery"
          : "Razorpay",
        subtotal,
        discount,
        deliveryFee,
        tax,
        total,
      });

      const orderId = data.order._id;

      if (selectedPayment?.type !== "cod") {
        const scriptLoaded = await loadRazorpayScript();

        if (!scriptLoaded) {
          throw new Error("Unable to load Razorpay Checkout. Check your internet connection and try again.");
        }

        const { data: paymentOrder } = await api.post(
          `/orders/${orderId}/payment/create`
        );

        await new Promise((resolve, reject) => {
          const checkout = new window.Razorpay({
            key: paymentOrder.keyId,
            amount: paymentOrder.amount,
            currency: paymentOrder.currency,
            name: "LocalDukaan.ai",
            description: "Order payment",
            order_id: paymentOrder.razorpayOrderId,
            prefill: {
              name: selectedAddress.name || "",
              contact: selectedAddress.phone || "",
            },
            notes: { localDukaanOrderId: orderId },
            theme: { color: "#16A34A" },
            handler: async (response) => {
              try {
                const { data: verification } = await api.post(
                  `/orders/${orderId}/payment/verify`,
                  {
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature,
                  }
                );

                if (!verification.success) {
                  reject(new Error("Payment verification failed. Please contact support before retrying."));
                  return;
                }

                resolve();
              } catch (error) {
                reject(error);
              }
            },
            modal: {
              ondismiss: () => reject(
                new Error("Payment was cancelled. Your order has not been confirmed.")
              ),
            },
          });

          checkout.on("payment.failed", (response) => {
            reject(new Error(
              response?.error?.description || "Payment failed. Please try again."
            ));
          });

          checkout.open();
        });
      }

      const voucher = completeOrder(orderId);
      if (appliedCoupon) redeemVoucher(appliedCoupon);

      toast.success(
        selectedPayment?.type === "cod"
          ? "Order placed successfully!"
          : "Payment successful! Order confirmed."
      );

      navigate("/order-success", {
        state: {
          localOrderId: orderId,
          orderId,
          total,
          eta:
            deliveryOption === "express"
              ? "Within 30 minutes"
              : "Today, by 8:00 PM",
          voucher,
          stores: [
            ...new Set(cartItems.map((item) => item.storeName)),
          ],
        },
      });
    } catch (error) {
      toast.error(apiMessage(error, error.message || "Unable to place your order."));
    } finally {
      setIsProcessingPayment(false);
    }
  };

  if (!cartItems.length) {
    return <section className="min-h-[60vh] bg-muted px-6 py-20 text-center"><h1 className="text-3xl font-bold text-foreground">Your local basket is waiting.</h1><p className="mt-3 text-muted-foreground">Add something lovely before checking out.</p><Link to="/products" className="mt-6 inline-flex rounded-xl bg-primary px-6 py-3 font-semibold text-white">Explore products</Link></section>;
  }

  return (
    <section className="min-h-screen bg-muted">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground">Checkout</h1>

        <div className="mt-8">
          <Stepper steps={STEPS} currentStep={step} />
        </div>

        <div className="mt-10 flex flex-col gap-8 lg:flex-row">
          <div className="flex-1 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <AnimatePresence mode="wait">
              {/* Step 1: Address */}
              {step === 0 && (
                <motion.div
                  key="address"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="text-xl font-bold text-foreground">Deliver to</h2>

                  <div className="mt-5 space-y-4">
                    {addresses.map((address) => (
                      <AddressCard
                        key={address.id}
                        address={address}
                        selected={String(address._id || address.id) === String(selectedAddressId)}
                        onSelect={setSelectedAddressId}
                      />
                    ))}
                  </div>

                  {!showAddressForm ? (
                    <button
                      type="button"
                      onClick={() => setShowAddressForm(true)}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border py-4 font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      <Plus size={18} />
                      Add New Address
                    </button>
                  ) : (
                    <form
                      onSubmit={handleAddAddress}
                      className="mt-5 space-y-4 rounded-2xl border border-border p-5"
                    >
                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          id="label"
                          label="Address Label"
                          placeholder="Home, Work..."
                          value={newAddress.label}
                          onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                        />
                        <FormField
                          id="name"
                          label="Full Name"
                          value={newAddress.name}
                          onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                        />
                      </div>

                      <FormField
                        id="phone"
                        label="Phone Number"
                        type="tel"
                        value={newAddress.phone}
                        onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                      />

                      <FormField
                        id="line1"
                        label="Address Line 1"
                        value={newAddress.line1}
                        onChange={(e) => setNewAddress({ ...newAddress, line1: e.target.value })}
                      />
                      <FormField
                        id="line2"
                        label="Address Line 2 (optional)"
                        value={newAddress.line2}
                        onChange={(e) => setNewAddress({ ...newAddress, line2: e.target.value })}
                      />

                      <div className="grid gap-4 sm:grid-cols-3">
                        <FormField
                          id="city"
                          label="City"
                          value={newAddress.city}
                          onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                        />
                        <FormField
                          id="state"
                          label="State"
                          value={newAddress.state}
                          onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                        />
                        <FormField
                          id="pincode"
                          label="Pincode"
                          value={newAddress.pincode}
                          onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                        />
                      </div>

                      <div className="flex gap-3 pt-1">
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
                </motion.div>
              )}

              {/* Step 2: Delivery */}
              {step === 1 && (
                <motion.div
                  key="delivery"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="text-xl font-bold text-foreground">Delivery Options</h2>

                  <div className="mt-5 space-y-4">
                    <button
                      type="button"
                      onClick={() => setDeliveryOption("standard")}
                      className={cn(
                        "flex w-full items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-all",
                        deliveryOption === "standard"
                          ? "border-primary bg-primary/10 shadow-card"
                          : "border-border hover:border-primary/40"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                          <Truck size={18} />
                        </span>
                        <div>
                          <p className="font-semibold text-foreground">Standard Delivery</p>
                          <p className="text-sm text-muted-foreground">Arrives today by 8:00 PM</p>
                        </div>
                      </div>
                      <span className="font-bold text-foreground">
                        {isPremium ? "FREE — Premium" : subtotal >= FREE_DELIVERY_THRESHOLD ? "FREE" : `₹${DELIVERY_FEE}`}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryOption("express")}
                      className={cn(
                        "flex w-full items-center justify-between gap-4 rounded-2xl border p-5 text-left transition-all",
                        deliveryOption === "express"
                          ? "border-primary bg-primary/10 shadow-card"
                          : "border-border hover:border-primary/40"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-marigold-light/20 text-marigold-dark">
                          <Zap size={18} />
                        </span>
                        <div>
                          <p className="font-semibold text-foreground">Express Delivery</p>
                          <p className="text-sm text-muted-foreground">Arrives within 30 minutes</p>
                        </div>
                      </div>
                      <span className="font-bold text-foreground">{isPremium ? "FREE — Premium" : `₹${EXPRESS_DELIVERY_FEE}`}</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Payment */}
              {step === 2 && (
                <motion.div
                  key="payment"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="text-xl font-bold text-foreground">Payment Method</h2>

                  <div className="mt-5 space-y-4">
                    {paymentMethods.map((method) => (
                      <PaymentCard
                        key={method.id}
                        method={method}
                        selected={method.id === selectedPaymentId}
                        onSelect={setSelectedPaymentId}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 4: Review */}
              {step === 3 && (
                <motion.div
                  key="review"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                >
                  <h2 className="text-xl font-bold text-foreground">Review Your Order</h2>

                  <div className="mt-5 space-y-3">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 rounded-xl border border-border p-3">
                        <img src={item.image} alt={item.name} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = productImageFallback(item.category); }} className="h-14 w-14 rounded-lg object-contain p-1" style={getProductImageVariantStyle(item.imageVariant)} />
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{item.name}</p>
                          <p className="text-sm text-muted-foreground">Qty {item.quantity}</p>
                        </div>
                        <span className="font-semibold text-foreground">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {selectedAddress && (
                    <div className="mt-6 flex items-start gap-3 rounded-2xl bg-muted p-4">
                      <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
                      <div className="text-sm text-muted-foreground">
                        <p className="font-semibold text-foreground">{selectedAddress.label}</p>
                        <p>
                          {selectedAddress.line1}, {selectedAddress.line2}, {selectedAddress.city},{" "}
                          {selectedAddress.state} - {selectedAddress.pincode}
                        </p>
                      </div>
                    </div>
                  )}

                  {selectedPayment && (
                    <p className="mt-3 text-sm text-muted-foreground">
                      Paying via <span className="font-medium text-foreground">{selectedPayment.label}</span>
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
              <Button
                type="button"
                variant="outline"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="rounded-xl border-border px-6 py-5"
              >
                <ArrowLeft size={16} />
                Back
              </Button>

              {step < STEPS.length - 1 ? (
                <Button
                  type="button"
                  disabled={!canContinue}
                  onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                  className="rounded-xl px-6 py-5"
                >
                  Continue
                  <ArrowRight size={16} />
                </Button>
              ) : (
                <Button onClick={handlePlaceOrder} className="rounded-xl px-8 py-5">
                  Place Order
                </Button>
              )}
            </div>
          </div>

          {/* Summary */}
          <div className="lg:w-96">
            <div className="sticky top-24">
              <PriceSummary subtotal={subtotal} discount={discount} deliveryFee={deliveryFee} tax={tax} deliveryLabel={isPremium ? "FREE — Premium" : undefined}>
                <CouponCard subtotal={subtotal} vouchers={vouchers} onApply={(value, code) => { setDiscount(value); setAppliedCoupon(code); }} />
              </PriceSummary>

              <Link
                to="/cart"
                className="mt-4 block text-center text-sm font-medium text-muted-foreground hover:text-primary"
              >
                Edit cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checkout;
