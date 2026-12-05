import { ShoppingBag, Truck, UtensilsCrossed } from "lucide-react";

export const CHANNELS = [
  { id: "Dine In", label: "Dine in", icon: UtensilsCrossed, hint: "Eat at the restaurant. Pick a table or scan the one you're at." },
  { id: "Takeaway", label: "Pickup", icon: ShoppingBag, hint: "Order ahead and collect it at the counter." },
  { id: "Delivery", label: "Delivery", icon: Truck, hint: "We bring it to your door." },
];
export const PICKUP = ["ASAP", "In 30 min", "In 45 min", "In 1 hour"];
export const PAY_COPY = {
  "Dine In": "Pay at your table when you're done.",
  Takeaway: "Pay at the counter when you collect.",
  Delivery: "Pay the delivery partner on arrival.",
};

export const phoneDigits = (v) => v.replace(/\D/g, "").slice(-10);
