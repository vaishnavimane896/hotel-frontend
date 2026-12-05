import { useState } from "react";
import { CalendarPlus, Clock3, Loader2, MapPin, Tag, UsersRound } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import PriceBreakdown from "@/components/common/PriceBreakdown";
import RequestStatusBadge from "@/components/common/RequestStatusBadge";
import { fmtDate } from "@/lib/bookingUtils";
import { downloadBookingIcs } from "@/lib/ics";
import { isRequestOpen, requestAmount, requestCancelState, requestStart, requestStatusCopy, requestToCalendarEntry } from "@/lib/eventRequestUtils";
import { cn } from "@/lib/utils";

/** One custom event of the signed-in guest: what they asked for, where it stands and what it costs. */
export default function EventRequestCard({ request: r, cancelHours, onCancel }) {
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [now] = useState(() => Date.now()); // fixed while the card is on screen
  const past = !isRequestOpen(r) || requestStart(r).getTime() < now;
  const cancel = requestCancelState(r, cancelHours, now);
  const amount = requestAmount(r);
  const note = requestStatusCopy(r);

  const doCancel = async () => {
    setBusy(true); setError("");
    const res = await onCancel(r.id);
    setBusy(false);
    if (res.ok) setConfirm(false); else setError(res.error);
  };

  return (
    <li className={cn("rounded-2xl border bg-card p-4", !isRequestOpen(r) && "opacity-80")}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-extrabold">{r.title}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Reference {r.id}</p>
        </div>
        <RequestStatusBadge status={r.status} />
      </div>

      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5"><Tag className="size-3.5 text-primary" />{r.eventType} · {r.category}</span>
        <span className="inline-flex items-center gap-1.5"><Clock3 className="size-3.5 text-primary" />{fmtDate(r.date, { weekday: "short", day: "numeric", month: "short" })} · {r.time}</span>
        <span className="inline-flex items-center gap-1.5"><UsersRound className="size-3.5 text-primary" />{r.seats} seats</span>
        {r.status === "Approved" && <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5 text-primary" />{r.payment}</span>}
      </div>

      {note && <p className="mt-2 text-xs text-slate-600">{note}</p>}
      {r.adminNote && <p className="mt-2 rounded-lg bg-secondary px-3 py-2 text-xs"><span className="font-bold">Message from the restaurant: </span>{r.adminNote}</p>}

      {amount && <PriceBreakdown amount={amount} totalLabel={r.quote ? "Final amount" : "Estimated total"} className="mt-3" />}

      {error && <Alert variant="destructive" className="mt-3"><AlertDescription>{error}</AlertDescription></Alert>}

      {isRequestOpen(r) && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {r.status === "Approved" && !past && (
            <Button type="button" size="sm" variant="outline" onClick={() => downloadBookingIcs(requestToCalendarEntry(r))} className="h-8 rounded-lg text-xs font-bold"><CalendarPlus className="size-3.5" />Add to calendar</Button>
          )}
          {confirm ? (
            <>
              <Button type="button" size="sm" disabled={busy} onClick={doCancel} className="h-8 rounded-lg bg-rose-600 text-xs font-bold text-white hover:bg-rose-700">{busy ? <Loader2 className="size-3.5 animate-spin" /> : "Yes, cancel"}</Button>
              <Button type="button" size="sm" variant="ghost" disabled={busy} onClick={() => setConfirm(false)} className="h-8 rounded-lg text-xs">Keep</Button>
            </>
          ) : cancel.ok ? (
            <Button type="button" size="sm" variant="ghost" onClick={() => setConfirm(true)} className="h-8 rounded-lg text-xs font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700">{r.status === "Pending" ? "Withdraw request" : "Cancel event"}</Button>
          ) : (
            <p className="text-[11px] text-muted-foreground">{cancel.reason}</p>
          )}
        </div>
      )}
    </li>
  );
}
