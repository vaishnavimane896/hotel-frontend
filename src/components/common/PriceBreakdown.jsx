import { Separator } from "@/components/ui/separator";
import { inr } from "@/lib/bookingUtils";
import { cn } from "@/lib/utils";

const pct = (rate) => `${Math.round((rate || 0) * 1000) / 10}%`;

function Row({ label, value, muted, className }) {
  return (
    <div className={cn("flex items-baseline justify-between gap-3 text-sm", muted && "text-muted-foreground", className)}>
      <span>{label}</span>
      <span className="font-semibold tabular-nums">{value}</span>
    </div>
  );
}

/**
 * Price of a custom event, line by line: price per person x seats, group discount, GST and the total.
 * `amount` is the breakdown the server sends (estimate or quote).
 */
export default function PriceBreakdown({ amount, totalLabel = "Total", className }) {
  if (!amount) return null;
  return (
    <div className={cn("space-y-2 rounded-xl border bg-secondary/40 p-4", className)}>
      <Row label={`${inr(amount.ratePerPerson)} × ${amount.seats} ${amount.seats === 1 ? "seat" : "seats"}`} value={inr(amount.subtotal)} />
      {amount.discount > 0 && <Row label={`Group discount (${amount.discountPct}%)`} value={`− ${inr(amount.discount)}`} className="text-emerald-700" />}
      {amount.gst > 0 && <Row label={`GST (${pct(amount.gstRate)})`} value={`+ ${inr(amount.gst)}`} muted />}
      <Separator />
      <Row label={totalLabel} value={inr(amount.total)} className="text-base font-extrabold [&>span]:text-foreground" />
    </div>
  );
}
