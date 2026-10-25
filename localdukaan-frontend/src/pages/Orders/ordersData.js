import products from "../Products/productsData";

const pick = (id) => products.find((product) => product.id === id);

const orders = [
  {
    id: "LD-20841",
    placedOn: "2026-07-18T10:24:00",
    status: "Out for Delivery",
    storeName: "Fresh Mart",
    storeId: 1,
    eta: "Today, 11:15 AM",
    address: "402, Sunrise Apartments, Sector 17, Chandigarh",
    paymentMethod: "UPI",
    items: [
      { ...pick(101), quantity: 2 },
      { ...pick(103), quantity: 1 },
    ],
  },
  {
    id: "LD-20790",
    placedOn: "2026-07-15T19:02:00",
    status: "Delivered",
    storeName: "Pizza Hub",
    storeId: 2,
    eta: "Delivered on 15 Jul, 7:44 PM",
    address: "402, Sunrise Apartments, Sector 17, Chandigarh",
    paymentMethod: "Credit Card",
    items: [
      { ...pick(201), quantity: 1 },
      { ...pick(204), quantity: 1 },
    ],
  },
  {
    id: "LD-20612",
    placedOn: "2026-07-08T13:40:00",
    status: "Delivered",
    storeName: "Fresh Mart",
    storeId: 1,
    eta: "Delivered on 8 Jul, 2:10 PM",
    address: "3rd Floor, Cyber Gate Tower, Industrial Area Phase 1, Chandigarh",
    paymentMethod: "Cash on Delivery",
    items: [{ ...pick(102), quantity: 3 }],
  },
  {
    id: "LD-20488",
    placedOn: "2026-06-29T09:15:00",
    status: "Cancelled",
    storeName: "Pizza Hub",
    storeId: 2,
    eta: "Cancelled by user",
    address: "402, Sunrise Apartments, Sector 17, Chandigarh",
    paymentMethod: "UPI",
    items: [{ ...pick(202), quantity: 2 }],
  },
];

export const getOrderTotal = (order) =>
  order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const getOrderById = (id) => orders.find((order) => order.id === id);

export default orders;
