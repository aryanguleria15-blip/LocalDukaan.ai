const paymentMethods = [
  {
    id: 1,
    type: "card",
    label: "HDFC Bank Credit Card",
    detail: "•••• •••• •••• 4821",
    expiry: "08/28",
    isDefault: true,
  },
  {
    id: 2,
    type: "upi",
    label: "UPI",
    detail: "aditya.sharma@okhdfcbank",
    isDefault: false,
  },
  {
    id: 3,
    type: "cod",
    label: "Cash on Delivery",
    detail: "Pay when your order arrives",
    isDefault: false,
  },
];

export default paymentMethods;
