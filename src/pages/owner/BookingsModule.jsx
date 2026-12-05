import { useMemo, useState } from "react";
import {
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  Check,
  Plus,
  Star,
  Users,
  UsersRound,
  X,
} from "lucide-react";
import { Alert, AlertAction, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  OwnerFilterButton,
  OwnerHero,
  OwnerPillTabs,
  OwnerSearch,
  OwnerSelect,
  OwnerStat,
} from "@/components/pages/owner/shared/ownerKit";
import { PERIODS, inPeriod } from "@/components/pages/owner/shared/period";
import { useBookings } from "@/hooks/useBookings";
import {
  STATUS,
  bookingStart,
  isOpen,
  localISO,
} from "@/lib/bookingUtils";
import { PAGE_SIZE, STATUS_OPTIONS, TYPE_OPTIONS } from "@/components/pages/owner/bookings/bookingsUtils";
import { DetailsDialog } from "@/components/pages/owner/bookings/BookingDetails";
import NewBookingDialog from "@/components/pages/owner/bookings/NewBookingDialog";
import BookingsPager from "@/components/pages/owner/bookings/BookingsPager";
import BookingsList from "@/components/pages/owner/bookings/BookingsList";
import useDebouncedValue from "@/hooks/useDebouncedValue";

/** Owner view of every booking made on the customer site. Same "bookings" collection as the guest's My Bookings. */
export default function BookingsModule() {
  const { bookings, tables, createBooking, setStatus: changeStatus } = useBookings();
  const [actionError, setActionError] = useState("");
  const setStatus = async (id, to, reason) => {
    const res = await changeStatus(id, to, reason);
    setActionError(res.ok ? "" : res.error);
    return res;
  };
  const [tab, setTab] = useState("all");
  const [kind, setKind] = useState("all");
  const [status, setStatusFilter] = useState("All");
  const [period, setPeriod] = useState("all");
  const [q, setQ] = useState("");
  const debouncedQ = useDebouncedValue(q);
  const [sel, setSel] = useState(null); // { id, action }
  const [creating, setCreating] = useState(false);
  const today = localISO();

  const isCancelled = (b) => b.status === STATUS.CANCELLED || b.status === STATUS.DECLINED;

  const stats = useMemo(() => ({
    pending: bookings.filter((b) => b.status === STATUS.PENDING).length,
    today: bookings.filter((b) => b.kind === "table" && b.date === today && isOpen(b)).length,
    upcoming: bookings.filter((b) => isOpen(b) && b.date >= today).length,
    total: bookings.length,
    completed: bookings.filter((b) => b.status === STATUS.COMPLETED).length,
    cancelled: bookings.filter(isCancelled).length,
  }), [bookings, today]);

  const rows = useMemo(() => {
    const term = debouncedQ.trim().toLowerCase();
    return bookings
      .filter((b) => tab === "all" || (tab === "upcoming" && isOpen(b) && b.date >= today) || (tab === "completed" && b.status === STATUS.COMPLETED) || (tab === "cancelled" && isCancelled(b)))
      .filter((b) => (kind === "all" || b.kind === kind) && (status === "All" || b.status === status) && inPeriod(b.date, period))
      .filter((b) => !term || `${b.id} ${b.name} ${b.phone} ${b.eventTitle || ""}`.toLowerCase().includes(term))
      .sort((a, b) => (isOpen(b) - isOpen(a)) || bookingStart(a) - bookingStart(b));
  }, [bookings, tab, kind, status, period, debouncedQ, today]);

  // Pagination: the page resets to 1 whenever the filters change (no effect needed).
  const sig = [tab, kind, status, period, q].join("|");
  const [pg, setPg] = useState({ sig, page: 1 });
  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const page = Math.min(pg.sig === sig ? pg.page : 1, pageCount);
  const goTo = (n) => setPg({ sig, page: n });
  const pageRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const filtersOn = q !== "" || kind !== "all" || status !== "All" || period !== "all";
  const clearFilters = () => { setQ(""); setKind("all"); setStatusFilter("All"); setPeriod("all"); };
  const selected = sel ? bookings.find((b) => b.id === sel.id) || null : null;
  const tabs = [
    { id: "all", label: "All Bookings", count: stats.total, icon: UsersRound },
    { id: "upcoming", label: "Upcoming", count: stats.upcoming, icon: CalendarDays },
    { id: "completed", label: "Completed", count: stats.completed, icon: Check },
    { id: "cancelled", label: "Cancelled", count: stats.cancelled, icon: X },
  ];

  const runAction = (b, a) => (a.reasons ? setSel({ id: b.id, action: a.label }) : setStatus(b.id, a.to));

  return (
    <div className="space-y-5">
      {actionError && (
        <Alert variant="destructive" className="pr-24">
          <AlertDescription className="font-semibold">{actionError}</AlertDescription>
          <AlertAction><Button type="button" variant="ghost" size="xs" onClick={() => setActionError("")} className="font-bold">Dismiss</Button></AlertAction>
        </Alert>
      )}

      <OwnerHero title="Bookings" subtitle="Manage table reservations, event tickets and private-event inquiries from the customer side.">
        <Button type="button" onClick={() => setCreating(true)} className="h-10 rounded-full bg-primary px-5 text-sm font-bold text-white shadow-md shadow-primary/25 hover:bg-primary-600">
          <Plus className="size-4" />New Booking
        </Button>
      </OwnerHero>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <OwnerStat label="Needs Response" value={stats.pending} icon={CalendarClock} tone="orange" />
        <OwnerStat label="Today's Bookings" value={stats.today} icon={CalendarCheck} tone="primary" />
        <OwnerStat label="Upcoming Bookings" value={stats.upcoming} icon={Users} tone="green" />
        <OwnerStat label="Total Bookings" value={stats.total} icon={Star} tone="purple" />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <OwnerSearch value={q} onChange={setQ} placeholder="Search by name, phone, or booking ID..." />
        <OwnerSelect label="Filter by status" value={status} onChange={setStatusFilter} options={STATUS_OPTIONS} />
        <OwnerSelect label="Filter by type" value={kind} onChange={setKind} options={TYPE_OPTIONS} />
        <OwnerSelect label="Filter by date" value={period} onChange={setPeriod} options={PERIODS} />
        <OwnerFilterButton active={filtersOn} onClick={clearFilters} />
      </div>

      <OwnerPillTabs tabs={tabs} value={tab} onChange={setTab} />

      {rows.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-6 py-16 text-center shadow-sm">
          <span className="flex size-12 items-center justify-center rounded-full bg-primary-50 text-primary"><CalendarDays className="size-6" /></span>
          <h2 className="text-base font-bold">{bookings.length === 0 ? "No bookings yet" : "No bookings in this view"}</h2>
          <p className="max-w-sm text-sm text-muted-foreground">{bookings.length === 0 ? "Reservations made on your website will show up here." : "Try another tab or clear the filters."}</p>
        </div>
      ) : (
        <>
          <BookingsList
            pageRows={pageRows}
            runAction={runAction}
            setSel={setSel}
            setStatus={setStatus}
         />

          <BookingsPager page={page} pageCount={pageCount} total={rows.length} from={(page - 1) * PAGE_SIZE + 1} to={Math.min(page * PAGE_SIZE, rows.length)} onPage={goTo} />
        </>
      )}

      <DetailsDialog sel={sel} booking={selected} onClose={() => setSel(null)} onAction={setStatus} />
      <NewBookingDialog open={creating} onOpenChange={setCreating} bookings={bookings} tables={tables} createBooking={createBooking} />
    </div>
  );
}
