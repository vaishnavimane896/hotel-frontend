import {
  AlertTriangle,
  Boxes,
  CheckCircle,
  IndianRupee,
  XCircle,
} from "lucide-react";
import { MotionCard } from "@/components/common/MotionCard";

export default function InventoryStatCards({
  metrics,
}) {
  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {[
          { label: "Total Items", value: metrics.totalItems, sub: "Across all categories", icon: Boxes, tone: "orange" },
          { label: "In Stock", value: `${metrics.inStock}`, sub: `${metrics.totalItems ? Math.round((metrics.inStock / metrics.totalItems) * 100) : 0}% of total`, icon: CheckCircle, tone: "emerald" },
          { label: "Low Stock", value: metrics.lowStock, sub: `${metrics.totalItems ? Math.round((metrics.lowStock / metrics.totalItems) * 100) : 0}% of total`, icon: AlertTriangle, tone: "amber" },
          { label: "Out of Stock", value: metrics.outOfStock, sub: `${metrics.totalItems ? Math.round((metrics.outOfStock / metrics.totalItems) * 100) : 0}% of total`, icon: XCircle, tone: "rose" },
          { label: "Total Value", value: `₹${Math.round(metrics.totalVal).toLocaleString("en-IN")}`, sub: "Current stock valuation", icon: IndianRupee, tone: "purple" },
        ].map((s, i) => {
          const Icon = s.icon;
          const tones = {
            orange: { bg: "", chip: "bg-primary-100 text-primary-600" },
            emerald: { bg: "", chip: "bg-emerald-100 text-emerald-600" },
            amber: { bg: "", chip: "bg-amber-100 text-amber-600" },
            rose: { bg: "", chip: "bg-rose-100 text-rose-600" },
            purple: { bg: "", chip: "bg-purple-100 text-purple-600" },
          };
          const t = tones[s.tone];
          return (
            <MotionCard
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`relative gap-0 p-4 ${t.bg}`}
            >
              <div className="flex items-start justify-between">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate">{s.label}</p>
                  <p className="text-2xl font-black text-foreground mt-1 font-mono">{s.value}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{s.sub}</p>
                </div>
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl shrink-0 ${t.chip}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              {/* Mini bar chart */}
              <svg viewBox="0 0 60 20" className="absolute bottom-2 right-2 h-6 w-12 opacity-20" aria-hidden>
                {[40, 60, 35, 80, 55, 70].map((h, j) => (
                  <rect key={j} x={j * 10} y={20 - h / 5} width="7" height={h / 5} rx="1" fill="currentColor" />
                ))}
              </svg>
            </MotionCard>
          );
        })}
      </div>
    </>
  );
}
