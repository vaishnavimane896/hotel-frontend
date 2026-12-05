import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarCheck, CalendarDays, CalendarPlus, ChevronDown, Clock, Phone, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePublicUi } from "@/context/public/publicUiStore";
import { useBookings } from "@/hooks/useBookings";
import { STATUS, TABLE_SLOT_MINUTES, bookingStart, customerCancelState, customerStatusCopy, fmtDate, inr, isOpen } from "@/lib/bookingUtils";
import { downloadBookingIcs } from "@/lib/ics";
import { PUBLIC_EVENTS } from "@/data/public/publicNav";
import { useBusiness } from "@/hooks/public/useBusiness";
import { cn } from "@/lib/utils";
import { PanelDialog, PanelEmpty, PanelHeader, PanelPagination, PanelTabs } from "../cart/panelUi";

const EVENT_DURATION_MINUTES = 180;
const PAGE_SIZE = 4;

/** Status pill colours. Finished / closed bookings stay neutral so upcoming ones stand out. */
const TONE = {
  [STATUS.PENDING]: "bg-amber-100 text-amber-800",
  [STATUS.CONFIRMED]: "bg-emerald-100 text-emerald-800",
  [STATUS.WAITLIST]: "bg-sky-100 text-sky-800",
  [STATUS.COMPLETED]: "bg-emerald-50 text-emerald-700",
  [STATUS.DECLINED]: "bg-red-100 text-red-700",
  [STATUS.NO_SHOW]: "bg-red-100 text-red-700",
};
const MUTED_TONE = "bg-muted text-muted-foreground";

/** A booking is "past" once it is closed (cancelled, declined, completed…) or its time has gone by. */
const isPastBooking = (b, now) => !isOpen(b) || bookingStart(b).getTime() + (b.kind === "table" ? TABLE_SLOT_MINUTES : EVENT_DURATION_MINUTES) * 60000 < now;

/** Pending / waitlisted bookings whose time passed are shown as "Expired", never as still waiting. */
const pillLabel = (b, past) => (past && isOpen(b) ? (b.status === STATUS.CONFIRMED ? "Past" : "Expired") : b.status);

/** Only say something when it adds to the status: waitlist info, or why it was cancelled / declined. */
const statusNote = (b, past) => {
  if (past && isOpen(b)) return "";
  if (b.status === STATUS.WAITLIST) return customerStatusCopy(b);
  if ((b.status === STATUS.CANCELLED || b.status === STATUS.DECLINED) && b.cancelReason) return b.cancelReason;
  return "";
};

function BookingCard({ booking: b, past, onCancel }) {
  const { phone, telHref } = useBusiness();
  const [confirm, setConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const cancel = customerCancelState(b);
  const title = b.kind === "table" ? `Table for ${b.guests}` : b.eventTitle;
  const label = pillLabel(b, past);
  const tone = (past ? [STATUS.COMPLETED, STATUS.DECLINED, STATUS.NO_SHOW].includes(label) && TONE[label] : TONE[label]) || MUTED_TONE;
  const note = statusNote(b, past);
  const preCount = b.preorder?.reduce((n, l) => n + l.qty, 0) || 0;
  const detail = b.kind === "event" ? `${inr(b.total)} · ${b.payment}` : b.tableLabel;

  return (
    <li className={cn("overflow-hidden rounded-2xl border bg-card shadow-[0_1px_2px_rgba(120,60,10,0.06)]", past && "opacity-90")}>
      {/* date + time band */}
      <div className={cn("flex items-center justify-between px-4 py-2.5 text-[13px] font-semibold", past ? "bg-muted/60 text-muted-foreground" : "bg-accent text-primary")}>
        <span className="inline-flex items-center gap-2"><CalendarDays className="size-4" />{fmtDate(b.date, { weekday: "short", day: "numeric", month: "short" })}</span>
        <span className="inline-flex items-center gap-1.5 tabular-nums"><Clock className="size-3.5" />{b.time}</span>
      </div>

      <div className="space-y-2.5 px-4 py-3">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[15px] font-semibold leading-snug">{title}</p>
          <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium", tone)}>{label}</span>
        </div>

        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Users className="size-3.5" />{b.guests} {b.guests === 1 ? "guest" : "guests"}
          {detail && <><span aria-hidden>·</span><span className="truncate">{detail}</span></>}
        </p>

        {preCount > 0 && (
          <div>
            <Button variant="unstyled"
              type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}
              className="flex items-center gap-1 rounded text-xs font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Pre-order · {preCount} {preCount === 1 ? "item" : "items"}
              <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
            </Button>
            {open && (
              <ul className="mt-1.5 space-y-1 text-[13px]">
                {b.preorder.map((l, n) => (
                  <li key={`${l.name}-${n}`} className="flex gap-2"><span className="w-7 shrink-0 tabular-nums text-muted-foreground">{l.qty} ×</span>{l.name}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        {note && <p className="rounded-lg bg-muted/60 px-2.5 py-1.5 text-xs text-foreground/80">{note}</p>}
      </div>

      {!past && (
        <div className="flex items-center justify-between gap-2 border-t px-3 py-2">
          <div className="flex items-center gap-1">
            {b.status !== STATUS.WAITLIST && (
              <Button type="button" variant="ghost" size="sm" onClick={() => downloadBookingIcs(b)} className="h-8 gap-1.5 rounded-full px-3 text-xs font-medium">
                <CalendarPlus className="size-3.5" />Calendar
              </Button>
            )}
            {phone && (
              <Button nativeButton={false} render={<a href={telHref} />} variant="ghost" size="sm" className="h-8 gap-1.5 rounded-full px-3 text-xs font-medium">
                <Phone className="size-3.5" />Call
              </Button>
            )}
          </div>
          {cancel.ok ? (
            <Button
              type="button" variant="ghost" size="sm" onClick={() => (confirm ? onCancel(b.id) : setConfirm(true))} onBlur={() => setConfirm(false)}
              className={cn("h-8 rounded-full px-3 text-xs font-medium", confirm ? "bg-destructive text-white hover:bg-destructive/90 hover:text-white" : "text-destructive hover:bg-destructive/10 hover:text-destructive")}
            >
              {confirm ? "Tap again to cancel" : "Cancel"}
            </Button>
          ) : (
            cancel.reason && <span className="pr-2 text-xs text-muted-foreground">Cancel by phone</span>
          )}
        </div>
      )}
    </li>
  );
}

/** "My bookings": upcoming reservations first; closed and expired ones are kept apart in "Past". */
export default function MyBookingsSheet() {
  const { panel, openPanel, closePanel } = usePublicUi();
  const { mine, cancelMine } = useBookings();
  const navigate = useNavigate();
  const [tab, setTab] = useState("upcoming");
  const [page, setPage] = useState(1);
  const bodyRef = useRef(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (panel !== "bookings") return undefined;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, [panel]);

  const upcoming = useMemo(
    () => mine.filter((b) => !isPastBooking(b, now)).sort((a, b) => bookingStart(a) - bookingStart(b)),
    [mine, now],
  );
  const past = useMemo(
    () => mine.filter((b) => isPastBooking(b, now)).sort((a, b) => bookingStart(b) - bookingStart(a)),
    [mine, now],
  );
  const list = tab === "upcoming" ? upcoming : past;
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const shown = list.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const goTo = (p) => { setPage(p); bodyRef.current?.scrollTo({ top: 0 }); };
  const changeTab = (t) => { setTab(t); goTo(1); };
  const browseEvents = () => { closePanel(); navigate(PUBLIC_EVENTS); };

  return (
    <PanelDialog open={panel === "bookings"} onOpenChange={(o) => !o && closePanel()}>
      <PanelHeader variant="slim" icon={CalendarCheck} title="My bookings" description="Your table reservations and event tickets." />
      {mine.length === 0 ? (
        <div className="flex-1 overflow-y-auto bg-background p-5">
          <PanelEmpty icon={CalendarCheck} title="No bookings yet" description="Reserve a table or grab seats for an upcoming event.">
            <Button onClick={() => openPanel("table-booking")} className="rounded-full px-5">Book a table</Button>
            <Button variant="outline" onClick={browseEvents} className="rounded-full px-5">Browse events</Button>
          </PanelEmpty>
        </div>
      ) : (
        <>
          <PanelTabs
            value={tab}
            onChange={changeTab}
            tabs={[{ value: "upcoming", label: "Upcoming", count: upcoming.length }, { value: "past", label: "Past", count: past.length }]}
          />
          <div ref={bodyRef} className="flex-1 overflow-y-auto bg-background p-3">
            {shown.length === 0 ? (
              <PanelEmpty
                icon={CalendarCheck}
                title={tab === "upcoming" ? "No upcoming bookings" : "No past bookings"}
                description={tab === "upcoming" ? "Reserve a table or grab seats for an upcoming event." : "Completed, cancelled and expired bookings will show up here."}
              >
                {tab === "upcoming" && <Button onClick={() => openPanel("table-booking")} className="rounded-full px-5">Book a table</Button>}
              </PanelEmpty>
            ) : (
              <ul className="space-y-3">{shown.map((b) => <BookingCard key={b.id} booking={b} past={tab === "past"} onCancel={cancelMine} />)}</ul>
            )}
          </div>
          <PanelPagination page={current} totalPages={totalPages} onPageChange={goTo} totalItems={list.length} pageSize={PAGE_SIZE} />
        </>
      )}
    </PanelDialog>
  );
}