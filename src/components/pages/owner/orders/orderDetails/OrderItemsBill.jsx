import { inr, itemQty } from "@/lib/orderUtils";

function BillRow({ label, value }) {
  return (
    <div className="flex justify-between"><span>{label}</span><span className="font-mono">{inr(value)}</span></div>
  );
}

/** Items list + bill breakdown. */
export function OrderItemsBill({ order, bill, paid }) {
  return (
    <div className="rounded-xl border border-border bg-slate-50/60">
      <div className="flex items-center justify-between px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
        <span>Items ({itemQty(order)})</span>
        <span>Amount</span>
      </div>
      <ul className="divide-y divide-slate-200/70 border-t border-slate-200/70">
        {order.items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2.5 px-3 py-2">
            <span className="mt-0.5 rounded-md bg-primary-500 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
              {item.qty}×
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-foreground">{item.name}</p>
              {item.notes?.length > 0 && (
                <p className="text-[11px] font-medium text-amber-600">{item.notes.join(" · ")}</p>
              )}
            </div>
            <span className="font-mono text-xs font-bold text-slate-700">{inr(item.price * item.qty)}</span>
          </li>
        ))}
      </ul>
      <div className="space-y-1 border-t border-slate-200/70 px-3 py-2.5 text-xs text-muted-foreground">
        <BillRow label="Subtotal" value={bill.subtotal} />
        {bill.service > 0 && <BillRow label="Service charge (10%)" value={bill.service} />}
        <BillRow label="GST (5%)" value={bill.gst} />
        <div className="flex items-center justify-between border-t border-dashed border-slate-300 pt-2">
          <span className="text-sm font-bold text-foreground">
            Total{" "}
            <span
              className={`ml-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                paid ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
              }`}
            >
              {paid ? "PAID" : order.payment === "Charge to Room" ? "TO ROOM BILL" : "DUE"}
            </span>
          </span>
          <span className="font-mono text-base font-extrabold text-primary-600">{inr(bill.total)}</span>
        </div>
      </div>
    </div>
  );
}
