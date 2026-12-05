import { useState } from "react";
import { ClipboardList, RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import SmartImage from "@/components/common/SmartImage";
import StatusBadge from "@/components/common/StatusBadge";
import { useUserStore } from "@/context/user/userDashboardStore";
import useOrderStats from "@/hooks/user/useOrderStats";
import useUserDishes from "@/hooks/user/useUserDishes";
import { formatDate, inr } from "@/lib/userData";
import { USER_PATHS } from "@/routes/paths";
import Panel from "./Panel";
import OrderDetailsDialog from "./OrderDetailsDialog";
import { Button } from "@/components/ui/button";

export const STATUS_KEY = { Completed: "completed", Cancelled: "cancelled", Preparing: "preparing", Ready: "preparing", Confirmed: "pending", New: "pending" };

/** Hook: puts an old order's dishes back in the cart (skips dishes that are no longer on the menu). */
export function useReorder() {
  const addToCart = useUserStore((s) => s.addToCart);
  const openCart = useUserStore((s) => s.openCart);
  const showToast = useUserStore((s) => s.showToast);
  const { byId } = useUserDishes();
  return (order) => {
    const available = order.items.filter((l) => byId[l.menuItemId]);
    available.forEach((l) => addToCart(l.menuItemId, l.qty, { silent: true }));
    if (!available.length) showToast("Those dishes are not on the menu right now");
    else showToast(`${available.length === order.items.length ? order.name : "Available dishes"} added to cart`, { actionLabel: "View cart", onAction: openCart });
  };
}

/** Last three orders as compact rows. Click a row for the receipt, ↺ to reorder. */
export default function RecentOrders() {
  const { orders: all, isLoading } = useOrderStats();
  const { byId } = useUserDishes();
  const reorder = useReorder();
  const [selected, setSelected] = useState(null);
  const orders = all.slice(0, 3);

  return (
    <Panel title="Recent Orders" icon={ClipboardList} to={USER_PATHS.orders} className="h-full">
      {orders.length === 0 ? (
        <div className="grid place-items-center rounded-xl border border-dashed border-primary-200 px-4 py-10 text-center">
          <p className="text-sm font-semibold text-foreground">{isLoading ? "Loading your orders…" : "No orders yet"}</p>
          <p className="text-xs text-muted-foreground">Your last orders will appear here.</p>
          <Link to={USER_PATHS.menu} className="mt-3 text-xs font-bold text-primary hover:underline">Browse the menu</Link>
        </div>
      ) : (
        <ul className="divide-y divide-primary-100/80">
          <AnimatePresence initial={false}>
            {orders.map((o, i) => (
              <motion.li key={o.id} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="group flex items-center gap-3 py-4 first:pt-1 last:pb-1 sm:gap-4">
                <Button variant="unstyled" type="button" onClick={() => setSelected(o)} aria-label={`View order ${o.id}`} className="shrink-0 overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <SmartImage src={byId[o.items[0]?.menuItemId]?.image} alt={o.name} className="size-12 rounded-xl sm:size-14" />
                </Button>
                <div className="min-w-0 flex-1">
                  <Button variant="unstyled" type="button" onClick={() => setSelected(o)} className="block max-w-full truncate text-left text-sm font-bold text-foreground hover:text-primary">{o.name}</Button>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">#{o.id} · {formatDate(o.date)}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className="text-[15px] font-extrabold tabular-nums text-foreground">{inr(o.total)}</span>
                  <StatusBadge status={STATUS_KEY[o.status] || "pending"} label={o.status} className="h-5 whitespace-nowrap rounded-full text-[10px]" />
                </div>
                <motion.button type="button" whileTap={{ rotate: -180, scale: 0.9 }} onClick={() => reorder(o)} aria-label={`Reorder ${o.name}`} title="Reorder" className="grid size-9 shrink-0 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-primary-50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <RotateCcw className="size-4" aria-hidden="true" />
                </motion.button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
      <OrderDetailsDialog order={selected} open={!!selected} onOpenChange={(o) => !o && setSelected(null)} onReorder={selected ? () => { reorder(selected); setSelected(null); } : undefined} />
    </Panel>
  );
}
