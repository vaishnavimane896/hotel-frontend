import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Layers, MapPin, Truck, Pencil, Trash2, Sliders, Clock } from "lucide-react";
import { ItemImage, STATUS_STYLES } from "./InventoryTable";

function Metric({ label, tone = "default", children }) {
  const tones = {
    default: "bg-slate-50 dark:bg-slate-800/50 text-foreground dark:text-slate-50",
    warn: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400",
    good: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  };
  return (
    <div className={`rounded-2xl px-4 py-3.5 ${tones[tone]}`}>
      <span className="block text-xs font-medium opacity-70">{label}</span>
      <span className="mt-1 block text-xl font-extrabold leading-tight">{children}</span>
    </div>
  );
}

function SpecRow({ icon: Icon, label, children }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <span className="flex items-center gap-3 text-sm text-muted-foreground dark:text-slate-400">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-100 text-primary-500 dark:bg-primary-500/15">
          <Icon className="h-4 w-4" />
        </span>
        {label}
      </span>
      <span className="text-sm font-semibold text-foreground dark:text-slate-50 text-right">{children}</span>
    </div>
  );
}

export default function InventoryDetailsSheet({ item, open, onClose, onEdit, onAdjustStock, onDelete }) {
  if (!item) return null;

  const s = STATUS_STYLES[item.status] || STATUS_STYLES["In Stock"];
  const totalValue = (item.stock * item.costPerUnit).toFixed(2);

  // Gauge: reorder level sits at the 50% mark
  const max = Math.max(item.reorderLevel * 2, item.stock, 1);
  const pct = Math.min(100, (item.stock / max) * 100);
  const reorderPct = Math.min(100, (item.reorderLevel / max) * 100);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="flex max-h-[90vh] w-full flex-col gap-0 overflow-hidden rounded-3xl border border-slate-100 bg-card p-0 shadow-2xl ring-0 dark:border-slate-800 dark:bg-slate-900 sm:max-w-xl"
      >
        <div className={`h-1.5 w-full shrink-0 bg-gradient-to-r ${s.bar}`} />

        <div className="flex-1 overflow-y-auto px-6 pb-2 pt-6 sm:px-8">
          {/* Header */}
          <div className="flex items-center gap-5 pr-8">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
              <div className={`absolute inset-0 rounded-full ${s.blob}`} />
              <ItemImage item={item} />
            </div>
            <div className="min-w-0">
              <span className={`inline-flex items-center gap-2 rounded-lg px-2.5 py-1 text-xs font-semibold ${s.badge}`}>
                <span className={`h-2 w-2 rounded-full ${s.dot}`} />
                {item.status}
              </span>
              <DialogTitle className="mt-2 text-2xl font-extrabold leading-tight tracking-tight text-foreground dark:text-slate-50">
                {item.name}
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm text-muted-foreground dark:text-slate-400">
                SKU {item.sku || "N/A"}
              </DialogDescription>
            </div>
          </div>

          {/* Stock gauge */}
          <div className={`mt-6 rounded-2xl px-5 py-4 ${s.panel}`}>
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-muted-foreground dark:text-slate-400">Available stock</span>
              <span>
                <span className={`text-3xl font-extrabold ${s.value}`}>{item.stock}</span>
                <span className="ml-1.5 text-sm text-muted-foreground dark:text-slate-400">{item.unit}</span>
              </span>
            </div>
            <div className="relative mt-3 h-2 rounded-full bg-white/80 dark:bg-slate-800">
              <div className={`h-full rounded-full bg-gradient-to-r ${s.bar}`} style={{ width: `${pct}%` }} />
              <span
                className="absolute -top-1 h-4 w-0.5 rounded bg-slate-400 dark:bg-slate-500"
                style={{ left: `${reorderPct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground dark:text-slate-400">
              Reorder at {item.reorderLevel} {item.unit}
            </p>
          </div>

          {/* Metrics */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            <Metric label="Reorder level" tone="warn">
              {item.reorderLevel} <span className="text-xs font-medium opacity-70">{item.unit}</span>
            </Metric>
            <Metric label="Cost per unit">${item.costPerUnit.toFixed(2)}</Metric>
            <Metric label="Total value" tone="good">${totalValue}</Metric>
          </div>

          {/* Specs */}
          <div className="mt-5 divide-y divide-slate-100 rounded-2xl border border-slate-100 px-4 dark:divide-slate-800 dark:border-slate-800">
            <SpecRow icon={Layers} label="Category">{item.category}</SpecRow>
            <SpecRow icon={Truck} label="Supplier">{item.supplier}</SpecRow>
            <SpecRow icon={MapPin} label="Location">{item.storageLocation}</SpecRow>
            <SpecRow icon={Clock} label="Last updated">{item.lastUpdated || "Recently"}</SpecRow>
          </div>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-3 border-t border-slate-100 bg-card px-6 py-4 dark:border-slate-800 dark:bg-slate-900 sm:px-8">
          <Button
            className="h-11 flex-1 gap-2 rounded-xl bg-primary-500 text-sm font-semibold text-white shadow-md shadow-primary-500/25 hover:bg-primary-600"
            onClick={() => { onAdjustStock(item); onClose(); }}
          >
            <Sliders className="h-4 w-4" /> Adjust Stock
          </Button>
          <Button
            variant="outline"
            className="h-11 flex-1 gap-2 rounded-xl text-sm font-semibold"
            onClick={() => { onEdit(item); onClose(); }}
          >
            <Pencil className="h-4 w-4" /> Edit Item
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Delete item"
            className="h-11 w-11 shrink-0 rounded-xl border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:border-rose-500/30 dark:hover:bg-rose-500/10"
            onClick={() => { onDelete(item.id); onClose(); }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
