import { locationLabel } from "@/lib/orderUtils";

/** Label + value shown in the "where it goes" info tile. */
export function getOrderInfo(order) {
  const label =
    order.type === "Room Service" ? "Deliver to" : order.type === "Dine In" ? "Table" : order.type === "Delivery" ? "Delivery to" : "Pickup";
  const value =
    order.type === "Dine In"
      ? `${order.table} · ${order.guests} guests`
      : order.type === "Delivery"
        ? order.deliveryAddress || "No delivery address recorded"
        : locationLabel(order).replace("Pickup · ", "Token ");
  return { label, value };
}
