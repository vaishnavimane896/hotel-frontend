import { useMemo } from "react";
import { useUserStore } from "@/context/user/userDashboardStore";

export const GST_RATE = 0.05; // same rate and rounding as the server (backend/src/utils/bill.js); pickup orders have no service charge

export function useCartSummary() {
  const cart = useUserStore((s) => s.cart);
  const menuItems = useUserStore((s) => s.menuItems);
  return useMemo(() => {
    const items = Object.entries(cart)
      .filter(([id]) => menuItems[id])
      .map(([id, qty]) => ({ ...menuItems[id], qty, lineTotal: menuItems[id].price * qty }));
    const count = items.reduce((n, l) => n + l.qty, 0);
    const subtotal = items.reduce((sum, l) => sum + l.lineTotal, 0);
    const tax = Math.round(subtotal * GST_RATE);
    return { items, count, subtotal, tax, total: subtotal + tax };
  }, [cart, menuItems]);
}
