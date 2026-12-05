export const inr = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

export const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(typeof value === "number" ? value : value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};

export const categoryLabel = (value = "") => String(value).replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export const toUiDish = (dish) => ({
  ...dish,
  id: dish.id || dish.code,
  desc: dish.desc || dish.description || "",
  category: dish.category || dish.categoryName || dish.categoryId || "other",
  price: Number(dish.salePrice || dish.price || 0),
  rating: Number(dish.rating || 0),
  reviews: Number(dish.reviews || 0),
  veg: Boolean(dish.veg ?? dish.labels?.some((label) => /veg/i.test(label))),
  tag: dish.tag || (dish.isPopular ? "Bestseller" : ""),
  popular: Boolean(dish.popular || dish.isPopular),
});

export const orderSubtotal = (order) => (order?.items || []).reduce((sum, item) => sum + Number(item.price || 0) * Number(item.qty || 0), 0);

/** Same maths as the server (backend/src/utils/bill.js): 10% service charge on Dine In / Room Service, then 5% GST. */
export function orderBill(order) {
  const subtotal = orderSubtotal(order);
  const service = order?.type === "Room Service" || order?.type === "Dine In" ? Math.round(subtotal * 0.1) : 0;
  const gst = Math.round((subtotal + service) * 0.05);
  return { subtotal, service, gst, total: subtotal + service + gst };
}

export const orderTotal = (order) => orderBill(order).total;

export const ACTIVE_ORDER_STATUSES = ["New", "Confirmed", "Preparing", "Ready"];

export const toUiOrder = (order) => {
  const first = order?.items?.[0];
  const total = orderTotal(order);
  return {
    ...order,
    id: order.code || order.id,
    name: first ? `${first.name}${order.items.length > 1 ? ` + ${order.items.length - 1} more` : ""}` : "Order",
    date: order.placedAt,
    total,
    itemCount: (order.items || []).reduce((n, item) => n + Number(item.qty || 0), 0),
    image: first?.image || "",
    status: order.status || "New",
    items: order.items || [],
  };
};
