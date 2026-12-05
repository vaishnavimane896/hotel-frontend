import { useState } from "react";
import { CalendarDays, Clock3, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import UserModal, { ModalDescription, ModalTitle } from "@/components/pages/user/shared/UserModal";
import StatusBadge from "@/components/common/StatusBadge";
import { useCancelRemoteBooking, useMyBookings } from "@/api/bookingsApi";
import { useUserStore } from "@/context/user/userDashboardStore";
import { getErrorMessage } from "@/lib/api";
import { formatDate } from "@/lib/userData";
import { USER_PATHS } from "@/routes/paths";
import Panel from "./Panel";

const OPEN = ["Pending", "Confirmed", "Waitlist"];
const BADGE = { Pending: "pending", Confirmed: "completed", Waitlist: "pending", Cancelled: "cancelled", Declined: "cancelled", Completed: "completed", "No Show": "cancelled" };
const startsAt = (b) => new Date(`${b.date}T00:00:00`).getTime();
export const bookingTitle = (b) => (b.kind === "event" ? b.eventTitle || "Event booking" : `Private event${b.occasion ? ` · ${b.occasion}` : ""}`);
export const bookingBadge = (status) => BADGE[status] || "pending";

/** The guest's next open booking (event tickets / private-event requests), with a details dialog and cancel. */
export default function BookingCard() {
  const { data, isLoading } = useMyBookings();
  const cancel = useCancelRemoteBooking();
  const showToast = useUserStore((s) => s.showToast);
  const [open, setOpen] = useState(false);

  const today = new Date().setHours(0, 0, 0, 0);
  const b = (data || []).filter((x) => OPEN.includes(x.status) && startsAt(x) >= today).sort((x, y) => startsAt(x) - startsAt(y))[0];

  const doCancel = () => cancel.mutate(b.id, {
    onSuccess: () => { setOpen(false); showToast("Booking cancelled"); },
    onError: (err) => showToast(getErrorMessage(err)),
  });

  return (
    <Panel title="Upcoming Bookings" icon={CalendarDays} to={USER_PATHS.bookings} className="h-full">
      {b ? (
        <>
          <div className="space-y-2 rounded-2xl border border-primary-100 bg-[#f8fafc] p-3.5">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[14px] font-extrabold text-foreground">{bookingTitle(b)}</p>
              <StatusBadge status={bookingBadge(b.status)} label={b.status} className="h-5 rounded-full text-[10px]" />
            </div>
            <p className="flex items-center gap-1.5 text-xs text-slate-600"><CalendarDays className="size-3.5 shrink-0 text-primary" aria-hidden="true" />{formatDate(b.date)}</p>
            <p className="flex items-center gap-1.5 text-xs text-slate-600"><Clock3 className="size-3.5 shrink-0 text-primary" aria-hidden="true" />{b.time}</p>
            <p className="flex items-center gap-1.5 text-xs text-slate-600"><Users className="size-3.5 shrink-0 text-primary" aria-hidden="true" />{b.guests} {b.kind === "event" ? "seat" : "guest"}{b.guests === 1 ? "" : "s"}</p>
            <Button type="button" variant="link" onClick={() => setOpen(true)} className="h-auto w-fit p-0 text-[11.5px] font-bold text-primary">View Details</Button>
          </div>
          <UserModal open={open} onOpenChange={setOpen} bare size="md">
            <div className="space-y-4 overflow-y-auto p-6 pr-14">
              <div>
                <ModalTitle className="flex flex-wrap items-center gap-2">{bookingTitle(b)} <StatusBadge status={bookingBadge(b.status)} label={b.status} className="h-5 text-[10px]" /></ModalTitle>
                <ModalDescription>Booking {b.id}</ModalDescription>
              </div>
              <ul className="space-y-2.5 text-[13px] text-slate-700">
                <li className="flex items-center gap-2.5"><CalendarDays className="size-4 text-primary" aria-hidden="true" />{formatDate(b.date)} at {b.time}</li>
                <li className="flex items-center gap-2.5"><Users className="size-4 text-primary" aria-hidden="true" />{b.guests} {b.kind === "event" ? "seats" : "guests"}</li>
              </ul>
              {b.note ? <p className="rounded-xl bg-primary-50 p-3 text-xs text-primary-900">{b.note}</p> : null}
              <Button variant="outline" onClick={doCancel} disabled={cancel.isPending} className="h-10 w-full rounded-xl border-rose-200 px-4 font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700">{cancel.isPending ? "Cancelling…" : "Cancel booking"}</Button>
              <p className="text-[11px] text-muted-foreground">Free cancellation closes 24 hours before the start.</p>
            </div>
          </UserModal>
        </>
      ) : (
        <div className="grid place-items-center rounded-xl border border-dashed border-primary-200 px-4 py-8 text-center">
          <CalendarDays className="size-7 text-primary/60" aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold text-foreground">{isLoading ? "Loading…" : "No upcoming bookings"}</p>
          <p className="text-xs text-muted-foreground">Book an event and it will show up here.</p>
          <Link to={USER_PATHS.events} className="mt-3 text-xs font-bold text-primary hover:underline">See events</Link>
        </div>
      )}
    </Panel>
  );
}
