import {
  CheckCircle,
  Grid3X3,
  UtensilsCrossed,
  XCircle,
} from "lucide-react";
import { MotionCard } from "@/components/common/MotionCard";

export default function MenuStatCards({
  stats,
}) {
  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Items", value: stats.total, sub: "All menu dishes", icon: UtensilsCrossed, color: "orange" },
          { label: "Available", value: stats.available, sub: "Ready for order", icon: CheckCircle, color: "emerald" },
          { label: "Unavailable", value: stats.unavailable, sub: "Out of stock / season", icon: XCircle, color: "rose" },
          { label: "Categories", value: stats.categories, sub: "Active groupings", icon: Grid3X3, color: "purple" },
        ].map((s, i) => {
          const Icon = s.icon;
          const colors = {
            orange: "text-primary-600 icon-bg-primary-100",
            emerald: "text-emerald-600",
            rose: "text-rose-600",
            purple: "text-purple-600",
          };
          const iconColors = {
            orange: "bg-primary-100 text-primary-600",
            emerald: "bg-emerald-100 text-emerald-600",
            rose: "bg-rose-100 text-rose-600",
            purple: "bg-purple-100 text-purple-600",
          };
          return (
            <MotionCard
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`relative gap-0 p-4 ${colors[s.color]}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{s.label}</p>
                  <p className="text-3xl font-black text-foreground mt-1 font-mono">{s.value}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{s.sub}</p>
                </div>
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconColors[s.color]}`}>
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              {/* Mini sparkline */}
              <svg viewBox="0 0 80 30" className="absolute bottom-2 right-10 h-8 w-16 opacity-20" aria-hidden>
                <path d="M0 24 C20 18 30 8 50 14 C65 18 75 6 80 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </MotionCard>
          );
        })}
      </div>
    </>
  );
}
