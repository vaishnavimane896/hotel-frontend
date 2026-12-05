import { useMemo } from "react";
import { useMyOrders } from "@/api/guestApi";
import { orderTotal, toUiOrder } from "@/lib/userData";

/** Points: 1 per ₹10 spent on completed orders. */
export const pointsFor = (spent) => Math.floor(spent / 10);

/** Everything the customer dashboard and payments page need, computed from the customer's real orders. */
export default function useOrderStats() {
  const query = useMyOrders();
  return useMemo(() => {
    const orders = (query.data || []).map(toUiOrder).sort((a, b) => b.date - a.date);
    const completed = orders.filter((o) => o.status === "Completed");
    const spent = completed.reduce((sum, o) => sum + orderTotal(o), 0);
    const points = pointsFor(spent);
    return {
      orders,
      completed,
      active: orders.filter((o) => ["New", "Confirmed", "Preparing", "Ready"].includes(o.status)),
      spent,
      avg: completed.length ? Math.round(spent / completed.length) : 0,
      points,
      nextRewardAt: (Math.floor(points / 500) + 1) * 500,
      isLoading: query.isLoading,
      isError: query.isError,
    };
  }, [query.data, query.isLoading, query.isError]);
}
