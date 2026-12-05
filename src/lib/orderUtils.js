/**
 * Hotel order helpers — one place for the rules of the order workflow.
 * (Statuses, per-type wording, kitchen SLA, bill math, time formatting.)
 */

export const ORDER_TYPES = ["Room Service", "Dine In", "Takeaway", "Delivery"];

/** Target minutes from "placed" to "handed over" before an order counts as delayed. */
export const SLA_MINUTES = { "Room Service": 30, "Dine In": 25, Takeaway: 15, Delivery: 40 };

/** Kitchen → guest flow. Same keys for every type; the wording differs per type. */
export const FLOW = ["New", "Confirmed", "Preparing", "Ready", "Completed"];

export const NEXT_STATUS = {
  New: "Confirmed",
  Confirmed: "Preparing",
  Preparing: "Ready",
  Ready: "Completed",
};

/** Cancelling is only allowed before the food is ready. */
export const CANCELLABLE = ["New", "Confirmed", "Preparing"];

export const CANCEL_REASONS = [
  "Guest changed mind",
  "Item unavailable",
  "Kitchen delay",
  "Wrong order / duplicate",
  "Guest checked out / left",
];

/** What the button says to move the order forward, per order type. */
const ACTION_LABEL = {
  New: "Confirm",
  Confirmed: "Start Cooking",
  Preparing: "Mark Ready",
  Ready: { "Room Service": "Delivered to Room", "Dine In": "Mark Served", Takeaway: "Hand Over", Delivery: "Hand to Courier" },
};

export const nextActionLabel = (order) => {
  const l = ACTION_LABEL[order.status];
  return typeof l === "object" ? l[order.type] : l;
};

/** "Completed" reads differently depending on how the guest receives the order. */
const DONE_LABEL = { "Room Service": "Delivered", "Dine In": "Served", Takeaway: "Picked Up", Delivery: "Delivered" };
const READY_LABEL = { "Room Service": "Ready to Send", "Dine In": "Ready to Serve", Takeaway: "Ready for Pickup", Delivery: "Ready for Dispatch" };

export const statusLabel = (status, type) => {
  if (status === "Completed") return DONE_LABEL[type] || "Completed";
  if (status === "Ready") return READY_LABEL[type] || "Ready";
  return status;
};

export const isActive = (o) => o.status !== "Completed" && o.status !== "Cancelled";

/* ---------------- location / guest ---------------- */

export const locationLabel = (o) =>
  o.type === "Room Service" ? `Room ${o.room}` : o.type === "Dine In" ? o.table : o.type === "Delivery" ? `Delivery · ${o.guestName || "Guest"}` : `Pickup · ${o.token}`;

/* ---------------- bill ---------------- */

export const SERVICE_CHARGE_RATE = 0.1; // room service & dine-in only
export const GST_RATE = 0.05;

export const orderBill = (o) => {
  const items = o.items || [];
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const service = o.type === "Room Service" || o.type === "Dine In" ? Math.round(subtotal * SERVICE_CHARGE_RATE) : 0;
  const gst = Math.round((subtotal + service) * GST_RATE);
  return { subtotal, service, gst, total: subtotal + service + gst };
};

export const itemQty = (o) => (o.items || []).reduce((s, i) => s + i.qty, 0);

export const inr = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

/* ---------------- time ---------------- */

export const fmtTime = (ts) =>
  new Date(ts).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });

export const minsBetween = (a, b) => Math.max(0, Math.floor((b - a) / 60000));

/** Minutes the order has been running (active) or took in total (finished). */
export const elapsedMins = (o, now) => {
  if (isActive(o)) return minsBetween(o.placedAt, now);
  const end = o.history?.[o.history.length - 1]?.at ?? now;
  return minsBetween(o.placedAt, end);
};

export const delayMins = (o, now) =>
  isActive(o) ? Math.max(0, elapsedMins(o, now) - (SLA_MINUTES[o.type] || 30)) : 0;

export const isDelayed = (o, now) => delayMins(o, now) > 0;

export const fmtDuration = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)}h ${m % 60}m`);

/* ---------------- new-order helpers ---------------- */

export const TABLES = Array.from({ length: 12 }, (_, i) => `Table ${String(i + 1).padStart(2, "0")}`);

/** Payment choices per channel (first one is the default). */
export const PAYMENT_OPTIONS = {
  "Room Service": ["Charge to Room", "Pay on Delivery"],
  "Dine In": ["Pay at Table", "Paid · UPI", "Paid · Card"],
  Takeaway: ["Paid · UPI", "Paid · Card", "Paid · Cash"],
  Delivery: ["Pay on Delivery", "Paid · UPI", "Paid · Card"],
};

/** Where staff-created orders come from. */
export const SOURCE_BY_TYPE = { "Room Service": "Front Desk", "Dine In": "Waiter POS", Takeaway: "Counter POS", Delivery: "Staff POS · Delivery" };

/** What a guest can choose on the website. There is no online gateway yet, so payment is always on the spot. */
export const GUEST_PAYMENT = { "Dine In": "Pay at Table", Takeaway: "Pay at Counter", Delivery: "Pay on Delivery" };

export const isUnpaid = (o) =>
  o.status !== "Cancelled" && ["Pay at Table", "Pay at Counter", "Pay on Delivery", "Charge to Room"].includes(o.payment);

export const nextOrderId = (orders) =>
  `ORD-${Math.max(1000, ...orders.map((o) => parseInt(String(o.id || "").split("-")[1], 10) || 0)) + 1}`;

export const nextToken = (orders) =>
  `T-${Math.max(0, ...orders.filter((o) => o.token).map((o) => parseInt(String(o.token).split("-")[1], 10) || 0)) + 1}`;

/** Tables that currently have a live dine-in order. */
export const busyTables = (orders) =>
  orders.filter((o) => o.type === "Dine In" && isActive(o)).flatMap((o) => [o.tableId, o.table].filter(Boolean));

const tableDigits = (value) => String(value || "").replace(/\D/g, "").padStart(2, "0");

export const isTableBusy = (table, orders) => orders.some((order) =>
  order.type === "Dine In" && isActive(order) &&
  (order.tableId === table.id || order.table === table.name || order.table === table.number ||
    (tableDigits(order.table) && tableDigits(order.table) === tableDigits(table.number))));

/** Keep seating occupancy connected to the order lifecycle. */
export const updateTableForOrder = (tables, order, status) => {
  if (order.type !== "Dine In") return tables;
  const target = status === "Completed" ? "Cleaning" : status === "Cancelled" ? "Available" : "Occupied";
  const digits = tableDigits(order.table);
  return tables.map((table) => {
    const matches = (order.tableId && order.tableId === table.id) || order.table === table.name ||
      order.table === table.number || (digits && digits === tableDigits(table.number));
    if (!matches) return table;
    const rest = { ...table };
    delete rest.activeOrderId;
    delete rest.activeBill;
    delete rest.guestsCount;
    delete rest.seatedTime;
    return { ...rest, status: target, ...(target === "Occupied" ? { activeOrderId: order.id } : {}) };
  });
};
