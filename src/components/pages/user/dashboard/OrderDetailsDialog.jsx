import { Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import SmartImage from "@/components/common/SmartImage";
import StatusBadge from "@/components/common/StatusBadge";
import UserModal from "@/components/pages/user/shared/UserModal";
import useUserDishes from "@/hooks/user/useUserDishes";
import { formatDate, inr, orderBill } from "@/lib/userData";

const STATUS_KEY = { Completed: "completed", Cancelled: "cancelled", Preparing: "preparing", Ready: "preparing", Confirmed: "pending", New: "pending" };

/** Receipt-style view of one real order. `onReorder` is optional. */
export default function OrderDetailsDialog({ order, open, onOpenChange, onReorder, onCancel, cancelling }) {
  const { byId } = useUserDishes();
  if (!order) return null;
  const bill = orderBill(order);
  const itemCount = order.items.reduce((n, l) => n + l.qty, 0);
  const cancellable = onCancel && ["New", "Confirmed", "Preparing"].includes(order.status);

  return (
    <UserModal
      open={open}
      onOpenChange={onOpenChange}
      icon={Receipt}
      title={`Order ${order.id}`}
      description={
        <span className="flex flex-wrap items-center gap-2">
          <span>{formatDate(order.date)} · {order.type}</span>
          <StatusBadge status={STATUS_KEY[order.status] || "pending"} label={order.status} />
        </span>
      }
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)} className="h-11 rounded-xl px-5 font-semibold">Close</Button>
          {cancellable ? <Button variant="outline" disabled={cancelling} onClick={onCancel} className="h-11 rounded-xl border-rose-200 px-5 font-bold text-rose-600 hover:bg-rose-50">{cancelling ? "Cancelling…" : "Cancel order"}</Button> : null}
          {onReorder ? <Button onClick={onReorder} className="h-11 rounded-xl px-6 font-bold">Reorder</Button> : null}
        </>
      }
    >
      <p className="mb-3 text-xs font-semibold text-muted-foreground">{itemCount} item{itemCount === 1 ? "" : "s"}</p>
      <ul className="space-y-2.5">
        {order.items.map((l, i) => (
          <li key={`${l.menuItemId || l.name}-${i}`} className="flex items-center gap-3 rounded-2xl border border-primary-100 bg-card p-2.5">
            <SmartImage src={byId[l.menuItemId]?.image} alt={l.name} className="size-14 shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13.5px] font-bold text-foreground">{l.name}</p>
              <p className="text-xs text-muted-foreground">{inr(l.price)} × {l.qty}</p>
            </div>
            <span className="text-sm font-bold tabular-nums text-foreground">{inr(l.price * l.qty)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 space-y-1.5 rounded-2xl bg-primary-50 px-4 py-3.5 text-[13px]">
        <div className="flex justify-between"><dt className="text-slate-600">Subtotal</dt><dd className="font-semibold tabular-nums">{inr(bill.subtotal)}</dd></div>
        {bill.service ? <div className="flex justify-between"><dt className="text-slate-600">Service charge (10%)</dt><dd className="font-semibold tabular-nums">{inr(bill.service)}</dd></div> : null}
        <div className="flex justify-between"><dt className="text-slate-600">GST (5%)</dt><dd className="font-semibold tabular-nums">{inr(bill.gst)}</dd></div>
        <div className="flex items-center justify-between border-t border-primary-200 pt-2"><dt className="font-bold text-foreground">Total</dt><dd className="text-xl font-extrabold tabular-nums text-foreground">{inr(bill.total)}</dd></div>
      </dl>
    </UserModal>
  );
}
