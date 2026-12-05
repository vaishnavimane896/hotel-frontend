import { AlertTriangle, Sliders } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function InventoryAlertBanner({
  items,
  metrics,
  setAdjTargetItem,
  setIsAdjModalOpen,
  setSelectedItem,
}) {
  return (
    <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
            <AlertTriangle className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-bold text-foreground">Reorder Needed</p>
            <p className="text-[11px] text-muted-foreground">{metrics.outOfStock} out of stock · {metrics.lowStock} running low</p>
          </div>
        </div>
        <Button
          size="sm"
          onClick={() => { setAdjTargetItem(null); setIsAdjModalOpen(true); }}
          className="h-8 gap-1.5 rounded-xl bg-amber-500 px-3 text-xs font-bold text-white hover:bg-amber-600"
        >
          <Sliders className="h-3.5 w-3.5" /> Adjust Stock
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.filter((i) => i.status === "Out of Stock" || i.status === "Low Stock").slice(0, 6).map((item) => (
          <Button variant="ghost"
            key={item.id}
            type="button"
            onClick={() => setSelectedItem(item)}
            className={`h-auto justify-start flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition hover:scale-[1.02] ${item.status === "Out of Stock" ? "border-rose-200 bg-rose-50 text-rose-700" : "border-amber-200 bg-card text-amber-700"}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${item.status === "Out of Stock" ? "bg-rose-500" : "bg-amber-500"}`} />
            {item.name} — <span className="font-mono">{item.stock} {item.unit}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
