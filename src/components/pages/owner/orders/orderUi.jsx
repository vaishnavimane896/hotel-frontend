import { BedDouble, UtensilsCrossed, ShoppingBag, Check, Flame, BellRing, Truck, ConciergeBell } from "lucide-react";
import { statusLabel } from "@/lib/orderUtils";

/** Visual identity of each hotel order channel. */
export const TYPE_META = {
  "Room Service": { icon: BedDouble, tile: "bg-indigo-50 text-indigo-600", text: "text-indigo-600", pill: "bg-violet-50 text-violet-700 ring-violet-200/70" },
  "Dine In": { icon: UtensilsCrossed, tile: "bg-primary-50 text-primary-600", text: "text-primary-600", pill: "bg-primary-50 text-primary-700 ring-primary-200/70" },
  Takeaway: { icon: ShoppingBag, tile: "bg-emerald-50 text-emerald-600", text: "text-emerald-600", pill: "bg-sky-50 text-sky-700 ring-sky-200/70" },
  Delivery: { icon: Truck, tile: "bg-sky-50 text-sky-600", text: "text-sky-600", pill: "bg-sky-50 text-sky-700 ring-sky-200/70" } };

export const STATUS_STYLE = {
  New: { pill: "bg-blue-50 text-blue-700 border-blue-200", dot: "bg-blue-500", bar: "bg-blue-500", pulse: true },
  Confirmed: { pill: "bg-violet-50 text-violet-700 border-violet-200", dot: "bg-violet-500", bar: "bg-violet-500" },
  Preparing: { pill: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500", bar: "bg-amber-500", pulse: true },
  Ready: { pill: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-500", bar: "bg-emerald-500" },
  Completed: { pill: "bg-slate-100 text-slate-600 border-border", dot: "bg-slate-400", bar: "bg-slate-400" },
  Cancelled: { pill: "bg-rose-50 text-rose-700 border-rose-200", dot: "bg-rose-500", bar: "bg-rose-500" } };

/** Icon for the "move to next step" action, by the order's CURRENT status. */
export const ACTION_ICON = {
  New: Check,
  Confirmed: Flame,
  Preparing: BellRing,
  Ready: Truck };
export const actionIconFor = (order) =>
  order.status === "Ready" && order.type === "Dine In" ? ConciergeBell : ACTION_ICON[order.status] || Check;

export function StatusBadge({ order, className = "" }) {
  const st = STATUS_STYLE[order.status] || STATUS_STYLE.New;
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold ${st.pill} ${className}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        {st.pulse && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${st.dot}`} />}
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${st.dot}`} />
      </span>
      {statusLabel(order.status, order.type)}
    </span>
  );
}

/** Channel pill (Room Service / Dine In / Takeaway). `muted` greys it out for finished orders. */
export function ChannelPill({ type, muted = false }) {
  const meta = TYPE_META[type] || TYPE_META.Takeaway;
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ring-inset ${
        muted ? "bg-slate-100 text-muted-foreground ring-slate-200/70" : meta.pill
      }`}
    >
      <Icon className="h-3.5 w-3.5" /> {type}
    </span>
  );
}
