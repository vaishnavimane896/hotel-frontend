import { useMemo } from "react";
import useOrderStats from "./useOrderStats";
import useUserDishes from "./useUserDishes";
import { orderBill } from "@/lib/userData";

/** Payments = the customer's completed orders (there is no online gateway: guests pay the restaurant directly). */
export default function useTransactions() {
  const { completed, isLoading } = useOrderStats();
  const { byId } = useUserDishes();
  const transactions = useMemo(
    () =>
      completed.map((o) => ({
        id: o.id,
        at: new Date(o.date).toISOString(),
        item: o.items[0]?.name || "Order",
        more: Math.max(0, o.items.length - 1),
        amount: o.total,
        bill: orderBill(o),
        status: "Paid",
        method: o.payment || "Paid at restaurant",
        image: byId[o.items[0]?.menuItemId]?.image || "",
      })),
    [completed, byId],
  );
  return { transactions, isLoading };
}
