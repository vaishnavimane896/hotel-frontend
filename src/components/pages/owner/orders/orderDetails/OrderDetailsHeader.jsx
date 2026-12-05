import { DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Clock, AlertTriangle, Timer } from "lucide-react";
import { delayMins, elapsedMins, fmtDuration, fmtTime, locationLabel } from "@/lib/orderUtils";
import { StatusBadge } from "../orderUi";

export function OrderDetailsHeader({ order, meta, now, active, cancelled, delayed }) {
  const TypeIcon = meta.icon;
  return (
    <DialogHeader className="shrink-0 space-y-0 px-5 pb-3 pt-4 text-left">
      <div className="flex items-start justify-between gap-3 pr-7">
        <div className="flex items-center gap-3">
          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${meta.tile}`}>
            <TypeIcon className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <DialogTitle className="text-lg font-extrabold tracking-tight text-foreground">
              {order.type === "Room Service" ? `Room ${order.room}` : locationLabel(order)}
            </DialogTitle>
            <DialogDescription className="mt-0.5 text-xs font-medium text-muted-foreground">
              {order.id} · {order.type}
            </DialogDescription>
          </div>
        </div>
        <StatusBadge order={order} />
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Clock className="h-3 w-3 text-primary-500" /> Placed {fmtTime(order.placedAt)}
        </span>
        <span className="flex items-center gap-1.5">
          <Timer className="h-3 w-3 text-slate-400" />
          {active ? `${fmtDuration(elapsedMins(order, now))} ago` : cancelled ? "Cancelled" : `Took ${fmtDuration(elapsedMins(order, now))}`}
        </span>
        {delayed && (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 font-bold text-rose-600">
            <AlertTriangle className="h-3 w-3" /> Delayed +{delayMins(order, now)} min
          </span>
        )}
      </div>
    </DialogHeader>
  );
}
