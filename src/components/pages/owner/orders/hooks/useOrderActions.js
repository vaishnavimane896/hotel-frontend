import {
  fmtTime,
  locationLabel,
  orderBill,
  statusLabel,
} from "@/lib/orderUtils";
import { getErrorMessage } from "@/lib/api";

export default function useOrderActions({
  bulkAdvanceable,
  bulkMutation,
  checkedOrders,
  clearFilters,
  createMutation,
  filteredOrders,
  orders,
  setChecked,
  setNow,
  setOpenInCancel,
  setSelectedId,
  setSelectedStatus,
  setSelectedType,
  show,
  statusMutation,
}) {
  const changeStatus = (id, status, extra = {}) => {
    const o = orders.find((x) => x.id === id);
    statusMutation.mutate({ id, status, cancelReason: extra.cancelReason }, { onError: (err) => show(getErrorMessage(err)) });
    setNow(Date.now());
    if (o) show(status === "Cancelled" ? `${id} cancelled` : `${id} → ${statusLabel(status, o.type)}`);
  };

  const bulkAdvance = () => {
    const ids = bulkAdvanceable.map((o) => o.id);
    bulkMutation.mutate(ids, { onError: (err) => show(getErrorMessage(err)) });
    setNow(Date.now());
    setChecked([]);
    show(`${ids.length} order${ids.length > 1 ? "s" : ""} moved to next step`);
  };

  const createOrder = (order) => {
    const payload = { ...order };
    ['id', 'token', 'placedAt', 'history'].forEach((k) => delete payload[k]);
    createMutation.mutate(payload, {
      onSuccess: (created) => {
        setNow(Date.now());
        clearFilters();
        show(`${created?.id || "Order"} sent to kitchen`);
      },
      onError: (err) => show(getErrorMessage(err, "Could not create the order.")),
    });
  };

  const copyId = (id) => {
    navigator.clipboard?.writeText(id).then(() => show(`${id} copied`), () => show("Could not copy"));
  };

  const openOrder = (o, cancel = false) => { setOpenInCancel(cancel); setSelectedId(o.id); };

  const exportOrders = () => {
    const list = checkedOrders.length ? checkedOrders : filteredOrders;
    const rows = [
      ["Order ID", "Channel", "Location", "Guest", "Items", "Amount (INR)", "Payment", "Placed", "Status"],
      ...list.map((o) => [
        o.id, o.type, locationLabel(o), o.guestName, o.items.map((i) => `${i.qty}x ${i.name}`).join("; "),
        orderBill(o).total, o.payment, fmtTime(o.placedAt), statusLabel(o.status, o.type),
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url; a.download = "orders.csv"; a.click();
    URL.revokeObjectURL(url);
    show(`Exported ${list.length} order${list.length === 1 ? "" : "s"}`);
  };

  // clicking a card / slice toggles that status filter
  const pickStatus = (status) => {
    setSelectedType("ALL");
    setSelectedStatus((cur) => (cur === status ? "ALL" : status));
  };

  return {
    changeStatus,
    bulkAdvance,
    createOrder,
    copyId,
    openOrder,
    exportOrders,
    pickStatus,
  };
}
