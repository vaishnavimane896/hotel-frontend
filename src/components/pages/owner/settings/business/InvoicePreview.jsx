import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { formatMoney } from "./businessSettingsConfig";

function InvoicePreviewHeader({ values, restaurant, seq }) {
  const { invoicePrefix, enableTax, taxNumber, showLogoOnInvoice } = values;
  return (
    <div className="bg-gradient-to-br from-primary via-primary-600 to-amber-600 p-5 text-white relative overflow-hidden">
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-xl pointer-events-none" />

      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          {showLogoOnInvoice ? (
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white font-extrabold text-sm shadow-inner">
              {restaurant?.logo ? <img src={restaurant.logo} alt="Restaurant logo" className="h-full w-full object-cover" /> : (restaurant?.name || "?").slice(0, 2).toUpperCase()}
            </span>
          ) : null}
          <div>
            <p className="text-base font-bold tracking-tight leading-none">
              {restaurant?.name || "Your restaurant"}
            </p>
            <p className="text-[11px] text-white/80 mt-1 font-medium">
              {[restaurant?.address, restaurant?.city].filter(Boolean).join(", ")}
            </p>
          </div>
        </div>

        <Badge className="bg-white/20 backdrop-blur-md border border-white/30 text-white font-mono text-[10px] px-2.5 py-1 rounded-lg">
          {invoicePrefix}{seq}
        </Badge>
      </div>

      {enableTax && taxNumber && (
        <p className="text-[10px] text-white/70 font-mono mt-3 pt-2 border-t border-white/15">
          GSTIN: <span className="font-semibold text-white">{taxNumber}</span>
        </p>
      )}
    </div>
  );
}

const SAMPLE_ITEMS = [
  { name: "Sample item 1", qty: 1, price: 300 },
  { name: "Sample item 2", qty: 2, price: 60 },
  { name: "Sample item 3", qty: 1, price: 90 },
];

export function InvoicePreview({ values, restaurant }) {
  const {
    symbol = "₹",
    position,
    decimals,
    enableTax,
    taxName,
    defaultTaxRate,
    taxMode,
    splitTax,
    invoicePrefix,
    numberFormat,
    startNumber,
    invoiceNotes,
    showTaxOnInvoice,
  } = values;

  const items = SAMPLE_ITEMS;
  const money = (amount) => formatMoney(amount, symbol, position, decimals);

  const subtotal = items.reduce((s, i) => s + i.qty * i.price, 0);
  const rate = Number(defaultTaxRate || 0);
  const taxAmt = enableTax ? (subtotal * rate) / 100 : 0;
  const total = taxMode === "inclusive" ? subtotal : subtotal + taxAmt;

  const seq =
    numberFormat === "padded"
      ? String(startNumber || 1).padStart(4, "0")
      : String(startNumber || 1);

  return (
    <Card className="relative bg-slate-50 overflow-hidden p-0">
      <InvoicePreviewHeader values={values} restaurant={restaurant} seq={seq} />

      {/* Main Content Card (Thermal Slip Styling) */}
      <div className="p-5 space-y-4 text-foreground dark:text-slate-200 font-sans">
        {/* Order Items */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 pb-1 border-b border-slate-200/80 dark:border-slate-800">
            <span>Item &amp; Qty</span>
            <span>Amount</span>
          </div>

          <div className="space-y-2 pt-1">
            {items.map((it) => (
              <div
                key={it.name}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-2 min-w-0 pr-2">
                  <span className="h-4.5 w-4.5 shrink-0 rounded-md bg-primary-100 dark:bg-primary-950/60 text-primary text-[10px] font-bold flex items-center justify-center border border-primary-200/50 dark:border-primary-800/40">
                    {it.qty}
                  </span>
                  <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
                    {it.name}
                  </span>
                </div>
                <span className="font-mono font-semibold text-foreground dark:text-slate-100 shrink-0">
                  {money(it.qty * it.price)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Totals Summary */}
        <div className="rounded-xl bg-slate-100/70 dark:bg-slate-950/60 p-3.5 space-y-2 border border-slate-200/60 dark:border-slate-800/80">
          <div className="flex justify-between text-xs text-muted-foreground dark:text-slate-400">
            <span>Subtotal</span>
            <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
              {money(subtotal)}
            </span>
          </div>

          {enableTax && showTaxOnInvoice && (
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
                {taxName || "GST"}
                <span className="text-[9px] font-semibold bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 rounded-md px-1.5 py-0.5">
                  {rate}%{taxMode === "inclusive" ? " incl." : ""}
                </span>
              </span>
              <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
                {money(taxAmt)}
              </span>
            </div>
          )}

          {enableTax && showTaxOnInvoice && splitTax && (
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono tracking-tight pl-0.5">
              {splitTax}
            </p>
          )}

          <div className="pt-2 border-t border-border dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-foreground dark:text-slate-100">
              Total Payable
            </span>
            <span className="text-base font-black text-primary font-mono">
              {money(total)}
            </span>
          </div>
        </div>

        {/* Footer Notes & Barcode */}
        <div className="text-center pt-1 space-y-2">
          <p className="text-[11px] text-slate-400 dark:text-slate-500 italic leading-relaxed">
            "{invoiceNotes}"
          </p>

          {/* Simulated Thermal Barcode */}
          <div className="flex flex-col items-center justify-center pt-2 gap-1 opacity-40 hover:opacity-100 transition-opacity">
            <div className="h-6 w-44 bg-[repeating-linear-gradient(90deg,#000_0px,#000_2px,transparent_2px,transparent_4px,#000_4px,#000_7px,transparent_7px,transparent_9px)] dark:bg-[repeating-linear-gradient(90deg,#fff_0px,#fff_2px,transparent_2px,transparent_4px,#fff_4px,#fff_7px,transparent_7px,transparent_9px)]" />
            <span className="text-[9px] font-mono text-slate-400 tracking-widest">
              *{invoicePrefix}{seq}*
            </span>
          </div>
        </div>
      </div>

      {/* Decorative Receipt Serrated Edge */}
      <div
        className="h-3 w-full bg-slate-50 dark:bg-slate-900"
        style={{
          maskImage: "radial-gradient(circle, transparent 4px, black 4px)",
          maskSize: "12px 12px",
          maskPosition: "center bottom",
          repeat: "repeat-x",
        }}
      />
    </Card>
  );
}
