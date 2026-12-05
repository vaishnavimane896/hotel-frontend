import { CalendarDays, Clock3, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants, Button } from "@/components/ui/button";
import { MotionPage } from "@/components/common/motion";
import StatusBadge from "@/components/common/StatusBadge";
import PageHeader from "@/components/pages/user/shared/PageHeader";
import { bookingBadge, bookingTitle } from "@/components/pages/user/dashboard/BookingCard";
import { useCancelRemoteBooking, useMyBookings } from "@/api/bookingsApi";
import { useUserStore } from "@/context/user/userDashboardStore";
import { getErrorMessage } from "@/lib/api";
import usePageTitle from "@/lib/usePageTitle";
import { formatDate, inr } from "@/lib/userData";
import { USER_PATHS } from "@/routes/paths";
import { cn } from "@/lib/utils";

const OPEN = ["Pending", "Confirmed", "Waitlist"];

/** /dashboard/user/bookings: event tickets and private-event requests. */
export default function UserBookings() {
  usePageTitle("My bookings");
  const { data, isLoading, isError } = useMyBookings();
  const cancel = useCancelRemoteBooking();
  const showToast = useUserStore((s) => s.showToast);
  const rows = [...(data || [])].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  const doCancel = (b) => cancel.mutate(b.id, { onSuccess: () => showToast("Booking cancelled"), onError: (err) => showToast(getErrorMessage(err)) });

  return (
    <MotionPage className="space-y-5">
      <PageHeader crumb="Bookings" title="My" accent="Bookings" subtitle="Event tickets and private-event requests." actions={<Link to={USER_PATHS.events} className={cn(buttonVariants(), "h-10 rounded-xl px-5 font-bold")}>Browse events</Link>} />
      {isError ? <p role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">We couldn’t load your bookings. Please refresh in a moment.</p> : null}
      {rows.length === 0 && !isError ? (
        <div className="grid place-items-center rounded-3xl border border-dashed border-primary-200 bg-card px-4 py-16 text-center">
          <CalendarDays className="size-9 text-primary/60" aria-hidden="true" />
          <p className="mt-3 text-sm font-bold text-foreground">{isLoading ? "Loading your bookings…" : "No bookings yet"}</p>
          <p className="text-xs text-muted-foreground">Reserve seats at an event and they will show up here.</p>
        </div>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {rows.map((b) => (
            <li key={b.id} className="space-y-3 rounded-2xl border border-slate-200/70 bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0"><p className="truncate text-[15px] font-bold text-foreground">{bookingTitle(b)}</p><p className="text-xs text-muted-foreground">#{b.id}</p></div>
                <StatusBadge status={bookingBadge(b.status)} label={b.status} className="h-5 shrink-0 rounded-full text-[10px]" />
              </div>
              <ul className="space-y-1.5 text-[13px] text-slate-600">
                <li className="flex items-center gap-2"><CalendarDays className="size-4 text-primary" aria-hidden="true" />{formatDate(b.date)}</li>
                <li className="flex items-center gap-2"><Clock3 className="size-4 text-primary" aria-hidden="true" />{b.time}</li>
                <li className="flex items-center gap-2"><Users className="size-4 text-primary" aria-hidden="true" />{b.guests} {b.kind === "event" ? "seat" : "guest"}{b.guests === 1 ? "" : "s"}{b.total ? ` · ${inr(b.total)}` : ""}</li>
              </ul>
              {OPEN.includes(b.status) ? <Button variant="outline" disabled={cancel.isPending} onClick={() => doCancel(b)} className="h-9 w-full rounded-xl border-rose-200 font-bold text-rose-600 hover:bg-rose-50">Cancel booking</Button> : null}
            </li>
          ))}
        </ul>
      )}
    </MotionPage>
  );
}
