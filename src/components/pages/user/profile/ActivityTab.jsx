import { CalendarCheck, CircleX, ShoppingBag, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { useMemo } from "react";
import { useMyOrders } from "@/api/guestApi";
import { USER_PATHS } from "@/routes/paths";
import TabHeading from "./TabHeading";

const KINDS = {
  New: { icon: ShoppingBag, cls: "bg-emerald-100 text-emerald-600", title: "Order placed" },
  Confirmed: { icon: CalendarCheck, cls: "bg-sky-100 text-sky-500", title: "Order confirmed" },
  Preparing: { icon: CalendarCheck, cls: "bg-amber-100 text-amber-600", title: "Order being prepared" },
  Ready: { icon: Truck, cls: "bg-primary-100 text-primary-500", title: "Order ready" },
  Completed: { icon: Truck, cls: "bg-primary-100 text-primary-500", title: "Order completed" },
  Cancelled: { icon: CircleX, cls: "bg-slate-200 text-slate-600", title: "Order cancelled" },
};

/** Recent account events, built from the real status history of the customer's orders. */
export default function ActivityTab() {
  const { data } = useMyOrders();
  const events = useMemo(
    () =>
      (data || [])
        .flatMap((o) => (o.history?.length ? o.history : [{ status: "New", at: o.placedAt }]).map((h) => ({ id: `${o.code}-${h.status}-${h.at}`, order: o.code, status: h.status, at: h.at })))
        .filter((e) => KINDS[e.status])
        .sort((a, b) => b.at - a.at)
        .slice(0, 8),
    [data],
  );

  return (
    <div>
      <TabHeading title="Recent Activity" subtitle="What’s happened on your account lately."
        action={<Link to={USER_PATHS.orders} className="rounded-md text-[13px] font-bold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">View all orders</Link>} />
      {events.length === 0 ? <p className="py-10 text-center text-sm text-muted-foreground">No activity yet. Place your first order to see it here.</p> : null}
      <ul className="divide-y divide-slate-100">
        {events.map((e, i) => {
          const { icon: Icon, cls, title } = KINDS[e.status];
          const when = new Date(e.at);
          return (
            <motion.li key={e.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.05 }} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
              <span className={`grid size-12 shrink-0 place-items-center rounded-full ${cls}`}><Icon className="size-5" aria-hidden="true" /></span>
              <div className="min-w-0 flex-1"><p className="text-[15px] font-bold text-foreground">{title}</p><p className="truncate text-[13px] text-muted-foreground">Order #{e.order}</p></div>
              <div className="text-right text-xs text-muted-foreground"><p className="font-medium text-slate-700">{when.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</p><p>{when.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })}</p></div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
