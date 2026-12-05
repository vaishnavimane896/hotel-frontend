import { Users } from "lucide-react";
import { cn } from "@/lib/utils";

/** "x / y seats booked" bar. */
export function SeatsProgress({ taken, capacity }) {
  const pct = Math.min(100, Math.round((taken / capacity) * 100));
  return (
        <div className="max-w-md pt-1">
          <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-muted-foreground">
            <span className="flex items-center gap-1"><Users className="size-3.5" />{taken} / {capacity} seats booked</span>
            <span>{pct}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
            <div className={cn("h-full rounded-full transition-all", pct >= 100 ? "bg-rose-500" : pct >= 80 ? "bg-orange-500" : "bg-primary")} style={{ width: `${pct}%` }} />
          </div>
        </div>
  );
}
