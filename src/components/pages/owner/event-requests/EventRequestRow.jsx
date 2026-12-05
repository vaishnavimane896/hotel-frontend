import { Clock3, Eye, Phone, Tag, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import RequestStatusBadge from "@/components/common/RequestStatusBadge";
import { getDateParts } from "@/data/public/eventsData";
import { inr } from "@/lib/bookingUtils";
import { requestAmount } from "@/lib/eventRequestUtils";
import { cn } from "@/lib/utils";

/** One custom-event request in the owner's list. */
export function EventRequestRow({ request: r, onReview }) {
  const parts = getDateParts(r.date);
  const amount = requestAmount(r);
  const pending = r.status === "Pending";
  return (
    <li className={cn("flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm transition hover:border-primary/30 hover:shadow-md sm:flex-row sm:items-center", pending && "border-orange-200")}>
      <span className="flex size-16 shrink-0 flex-col items-center justify-center rounded-xl bg-primary-50 leading-none text-primary">
        <span className="text-xl font-extrabold">{parts.day}</span>
        <span className="mt-1 text-[10px] font-bold tracking-wider">{parts.month}</span>
      </span>

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="truncate text-base font-bold text-foreground">{r.title}</h3>
          <RequestStatusBadge status={r.status} />
          <span className="text-[11px] font-semibold text-muted-foreground">{r.id}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <span className="flex items-center gap-1.5"><Tag className="size-4 text-primary" />{r.eventType} · {r.category}</span>
          <span className="flex items-center gap-1.5"><Clock3 className="size-4 text-primary" />{parts.weekday}, {r.time}</span>
          <span className="flex items-center gap-1.5"><UsersRound className="size-4 text-primary" />{r.seats} seats</span>
        </div>
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><Phone className="size-3.5" />{r.name} · {r.phone}</p>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-center">
        <div className="sm:text-right">
          <p className="text-lg font-extrabold leading-tight">{inr(amount?.total)}</p>
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{r.quote ? "Final amount" : "Estimate"}</p>
        </div>
        <Button type="button" variant={pending ? "default" : "outline"} onClick={onReview} className={cn("h-9 rounded-full px-4 text-xs font-bold", pending ? "bg-primary text-white shadow-md shadow-primary/25 hover:bg-primary-600" : "border-border text-primary-700")}>
          <Eye className="size-4" />{pending ? "Review & approve" : "View details"}
        </Button>
      </div>
    </li>
  );
}
