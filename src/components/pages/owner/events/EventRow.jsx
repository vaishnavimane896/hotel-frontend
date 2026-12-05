import { BarChart3, Clock3, Eye, Pencil, Tag } from "lucide-react";
import SmartImage from "@/components/common/SmartImage";
import { Button } from "@/components/ui/button";
import { DotBadge } from "@/components/pages/owner/shared/ownerKit";
import { inr } from "@/lib/bookingUtils";
import { cn } from "@/lib/utils";
import { SeatsProgress } from "./SeatsProgress";

/** One event in the owner's list. */
export function EventRow({ e, taken, pending, state, onViewDetails, onManage, onViewReport }) {
  return (
    <li className={cn("group flex flex-col gap-4 rounded-2xl border border-border bg-card p-3 shadow-sm transition hover:border-primary/30 hover:shadow-md sm:flex-row sm:items-center", e.published === false && "border-dashed")}>
      <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-xl sm:h-32 sm:w-56">
        <SmartImage src={e.image} alt={e.title} className={cn("size-full transition duration-300 group-hover:scale-105", e.ended && "grayscale-[40%]")} />
        <span className="absolute left-2.5 top-2.5 flex min-w-11 flex-col items-center rounded-lg bg-white px-2 py-1.5 leading-none shadow-sm">
          <span className="text-base font-extrabold text-slate-900">{e.parts.day}</span>
          <span className="mt-0.5 text-[10px] font-bold tracking-wider text-slate-700">{e.parts.month}</span>
        </span>
        {e.price > 0 && <span className="absolute bottom-2.5 right-2.5 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">{inr(e.price)}<span className="font-medium text-white/80"> / person</span></span>}
      </div>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="truncate text-base font-bold text-foreground">{e.title}</h3>
          <DotBadge status={state} />
        </div>
        {e.desc && <p className="line-clamp-1 max-w-lg text-xs text-muted-foreground">{e.desc}</p>}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-0.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <span className="flex items-center gap-1.5"><Clock3 className="size-4 text-primary" />{e.time}</span>
          <span className="flex items-center gap-1.5"><Tag className="size-4 text-primary" />{e.cat || "Event"}</span>
          {pending > 0 && <span className="rounded-full bg-orange-50 px-2 py-0.5 text-[11px] font-bold text-orange-600">{pending} request{pending === 1 ? "" : "s"} waiting</span>}
        </div>
        {e.capacity > 0 && <SeatsProgress taken={taken} capacity={e.capacity} />}
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
        {e.ended ? (
          <>
            <Button type="button" variant="outline" onClick={onViewReport} className="h-9 rounded-full border-border px-4 text-xs font-bold text-primary-700">View Report<BarChart3 className="size-4" /></Button>
            <Button type="button" onClick={onViewDetails} className="h-9 rounded-full bg-primary px-4 text-xs font-bold text-white shadow-md shadow-primary/25 hover:bg-primary-600"><Eye className="size-4" />View Details</Button>
          </>
        ) : (
          <>
            <Button type="button" variant="outline" onClick={onViewDetails} className="h-9 rounded-full border-border px-4 text-xs font-bold text-primary-700"><Eye className="size-4" />View Details</Button>
            <Button type="button" onClick={onManage} className="h-9 rounded-full bg-primary px-4 text-xs font-bold text-white shadow-md shadow-primary/25 hover:bg-primary-600"><Pencil className="size-4" />Manage Event</Button>
          </>
        )}
      </div>
    </li>
  );
}
