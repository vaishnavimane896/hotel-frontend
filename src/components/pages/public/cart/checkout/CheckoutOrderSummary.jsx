import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import SmartImage from "@/components/common/SmartImage";
import VegMark from "@/components/common/VegMark";
import { inr } from "@/lib/orderUtils";
import { QtyStepper } from "../panelUi";

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between text-muted-foreground"><span>{label}</span><span className="tabular-nums">{inr(value)}</span></div>
  );
}

/** Right column: cart lines, bill breakdown, errors and the submit button. */
export function CheckoutOrderSummary({ lines, setQty, bill, serverError, tried, hasError, busy }) {
  return (
    <aside className="flex flex-col border-t bg-secondary/40 md:max-h-[92vh] md:border-l md:border-t-0">
      <h3 className="px-5 pt-5 text-sm font-bold sm:px-6">Order summary</h3>
      <ul className="flex-1 space-y-3 p-5 sm:px-6 md:overflow-y-auto">
        {lines.map((l) => (
          <li key={l.key} className="flex items-center gap-3">
            <SmartImage src={l.image} alt={l.name} className="size-12 shrink-0 rounded-lg" />
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-xs font-semibold">{l.veg === true && <VegMark veg className="shrink-0 scale-90" />}<span className="truncate">{l.name}</span></p>
              {l.note && <p className="truncate text-[11px] italic text-muted-foreground">&ldquo;{l.note}&rdquo;</p>}
              <QtyStepper value={l.qty} onChange={(n) => setQty(l.key, n)} label={l.name} className="mt-1 h-7 scale-95 origin-left" />
            </div>
            <span className="text-xs font-bold tabular-nums">{inr(l.price * l.qty)}</span>
          </li>
        ))}
      </ul>
      <div className="space-y-2 border-t bg-card p-5 text-sm sm:px-6">
        <SummaryRow label="Subtotal" value={bill.subtotal} />
        {bill.service > 0 && <SummaryRow label="Service charge (10%)" value={bill.service} />}
        <SummaryRow label="GST (5%)" value={bill.gst} />
        <Separator />
        <div className="flex items-center justify-between text-base font-bold"><span>Total</span><span className="tabular-nums">{inr(bill.total)}</span></div>
        {serverError && <p role="alert" className="text-xs font-medium text-destructive">{serverError}</p>}
        {tried && hasError && <p role="alert" className="text-xs font-medium text-destructive">Please fix the highlighted details above.</p>}
        <Button type="submit" disabled={busy} className="mt-1 h-11 w-full rounded-full text-sm font-semibold">
          {busy ? "Placing order…" : `Place order · ${inr(bill.total)}`}
        </Button>
      </div>
    </aside>
  );
}
