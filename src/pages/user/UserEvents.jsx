import { useMemo, useState } from "react";
import { CalendarDays, CalendarPlus, PartyPopper, Sparkles, Ticket } from "lucide-react";
import { MotionPage, Stagger, StaggerItem } from "@/components/common/motion";
import PageHeader from "@/components/pages/user/shared/PageHeader";
import Panel from "@/components/pages/user/dashboard/Panel";
import EventCard from "@/components/pages/public/events/EventCard";
import MyEventRequests from "@/components/pages/user/events/MyEventRequests";
import { EventActionsProvider } from "@/components/pages/public/events/EventActionsProvider";
import { useEventActions } from "@/components/pages/public/events/EventActionsContext";
import { StatusPill } from "@/components/pages/public/booking/bookingUi";
import { Button } from "@/components/ui/button";
import useEvents from "@/hooks/public/useEvents";
import { useBookings } from "@/hooks/useBookings";
import { bookingStart, customerCancelState, customerStatusCopy, fmtDate, inr, isOpen } from "@/lib/bookingUtils";
import { downloadBookingIcs } from "@/lib/ics";
import { cn } from "@/lib/utils";

function MyEventBooking({ booking: b, onCancel }) {
  const [confirm, setConfirm] = useState(false);
  const [now] = useState(() => Date.now()); // fixed while the card is on screen
  const past = !isOpen(b) || bookingStart(b).getTime() < now;
  const cancel = customerCancelState(b);
  const note = customerStatusCopy(b);
  return (
    <li className={cn("rounded-2xl border bg-card p-4", past && "opacity-80")}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-extrabold">{b.eventTitle}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">{fmtDate(b.date, { weekday: "short", day: "numeric", month: "short" })} · {b.time} · {b.guests} {b.kind === "event" ? "seat" : "guest"}{b.guests === 1 ? "" : "s"}{b.kind === "event" ? ` · ${inr(b.total)}` : ""}</p>
        </div>
        <StatusPill status={b.status} />
      </div>
      {note && <p className="mt-2 text-xs text-slate-600">{note}</p>}
      {isOpen(b) && !past && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button type="button" size="sm" variant="outline" onClick={() => downloadBookingIcs(b)} className="h-8 rounded-lg text-xs font-bold"><CalendarPlus className="size-3.5" />Add to calendar</Button>
          {confirm ? (
            <>
              <Button type="button" size="sm" onClick={() => { onCancel(b.id); setConfirm(false); }} className="h-8 rounded-lg bg-rose-600 text-xs font-bold text-white hover:bg-rose-700">Yes, cancel</Button>
              <Button type="button" size="sm" variant="ghost" onClick={() => setConfirm(false)} className="h-8 rounded-lg text-xs">Keep</Button>
            </>
          ) : cancel.ok ? (
            <Button type="button" size="sm" variant="ghost" onClick={() => setConfirm(true)} className="h-8 rounded-lg text-xs font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700">Cancel</Button>
          ) : (
            <p className="text-[11px] text-muted-foreground">{cancel.reason}</p>
          )}
        </div>
      )}
    </li>
  );
}

function Content() {
  const { openDetails, openBooking, openPrivateInquiry, openCustomEvent } = useEventActions();
  const events = useEvents();
  const { mine, cancelMine } = useBookings();
  const upcoming = useMemo(() => events.filter((e) => !e.ended), [events]);
  const myEvents = useMemo(() => mine.filter((b) => b.kind === "event" || b.kind === "private"), [mine]);

  return (
    <MotionPage>
      <Stagger stagger={0.07} className="space-y-4">
        <StaggerItem>
          <PageHeader
            crumb="Dashboard / Events"
            title="Events"
            accent="& tickets"
            subtitle="Book seats for upcoming events and keep track of your tickets."
            actions={<>
              <Button type="button" onClick={openCustomEvent} className="h-10 rounded-xl bg-primary px-4 font-bold text-white hover:bg-primary-600"><Sparkles className="size-4" />Create your event</Button>
              <Button type="button" variant="outline" onClick={openPrivateInquiry} className="h-10 rounded-xl px-4 font-bold"><PartyPopper className="size-4" />Plan a private event</Button>
            </>}
          />
        </StaggerItem>

        <StaggerItem>
          <Panel title="My event bookings" icon={Ticket}>
            {myEvents.length === 0 ? (
              <p className="py-4 text-center text-sm text-muted-foreground">You haven&apos;t booked any events yet. Pick one below to reserve your seats.</p>
            ) : (
              <ul className="grid gap-3 lg:grid-cols-2">{myEvents.map((b) => <MyEventBooking key={b.id} booking={b} onCancel={cancelMine} />)}</ul>
            )}
          </Panel>
        </StaggerItem>

        <StaggerItem>
          <Panel title="My event requests" icon={Sparkles}>
            <MyEventRequests onCreate={openCustomEvent} />
          </Panel>
        </StaggerItem>

        <StaggerItem>
          <Panel title="Upcoming events" icon={CalendarDays}>
            {upcoming.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">No events are scheduled right now. Check back soon!</p>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {upcoming.map((e) => <EventCard key={e.id} event={e} onDetails={openDetails} onBook={openBooking} />)}
              </div>
            )}
          </Panel>
        </StaggerItem>
      </Stagger>
    </MotionPage>
  );
}

/** /dashboard/user/events — browse upcoming events, book seats, manage my tickets. */
export default function UserEvents() {
  return <EventActionsProvider><Content /></EventActionsProvider>;
}
