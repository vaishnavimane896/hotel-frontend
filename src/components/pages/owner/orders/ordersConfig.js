import { STATUS_STYLE } from "@/components/pages/owner/orders/orderUi";

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

export // "KITCHEN" = Confirmed + Preparing
const STATUS_FILTERS = [
  { id: "ALL", label: "All" },
  { id: "New", label: "New" },
  { id: "KITCHEN", label: "In Kitchen" },
  { id: "Ready", label: "Ready" },
  { id: "Completed", label: "Done" },
  { id: "Cancelled", label: "Cancelled" },
];

export const matchesStatus = (o, f) =>
  f === "ALL" || (f === "KITCHEN" ? o.status === "Confirmed" || o.status === "Preparing" : o.status === f);

export const STATUS_DOT = {
  New: STATUS_STYLE.New.dot, KITCHEN: STATUS_STYLE.Preparing.dot, Ready: STATUS_STYLE.Ready.dot,
  Completed: STATUS_STYLE.Completed.dot, Cancelled: STATUS_STYLE.Cancelled.dot,
};

export const SORTS = { newest: "Newest first", oldest: "Oldest first", amount: "Highest amount" };
