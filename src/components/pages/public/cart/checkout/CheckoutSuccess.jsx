import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SLA_MINUTES, inr, orderBill } from "@/lib/orderUtils";
import { PAY_COPY } from "./checkoutConfig";

export function CheckoutSuccess({ order, firstName, onTrack, onClose }) {
  const bill = orderBill(order);
  const rows = [
    ["Order", order.id],
    [order.type === "Takeaway" ? "Pickup token" : order.type === "Dine In" ? "Table" : "Delivering to", order.token || order.table || order.deliveryAddress || "-"],
    ["Items", order.items.reduce((s, i) => s + i.qty, 0)],
    ["Total", inr(bill.total)],
  ];
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center gap-3 p-8 text-center sm:p-12">
      <span className="flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 className="size-9" /></span>
      <DialogTitle className="text-2xl font-extrabold">Order placed</DialogTitle>
      <DialogDescription className="max-w-sm text-sm">
        Thanks{firstName ? ` ${firstName}` : ""}. The kitchen has your order, usually ready in about {SLA_MINUTES[order.type]} minutes. {PAY_COPY[order.type]}
      </DialogDescription>
      <dl className="mt-2 grid w-full max-w-sm grid-cols-2 gap-2 text-left">
        {rows.map(([k, v]) => (
          <div key={k} className="rounded-xl border bg-secondary/50 p-3">
            <dt className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{k}</dt>
            <dd className="truncate text-sm font-bold text-foreground">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 flex w-full max-w-sm gap-2">
        <Button variant="outline" onClick={onClose} className="h-11 flex-1 rounded-full">Back to menu</Button>
        <Button onClick={onTrack} className="h-11 flex-1 rounded-full">Track order</Button>
      </div>
    </motion.div>
  );
}
