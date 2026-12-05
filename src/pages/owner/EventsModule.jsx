import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarCheck, CalendarDays, ClipboardList, EyeOff, History, Plus } from "lucide-react";
import ConfirmModal from "@/components/common/ConfirmModal";
import { Alert, AlertAction, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import EventFormModal from "@/components/pages/owner/events/EventFormModal";
import { EventRow } from "@/components/pages/owner/events/EventRow";
import { EventDetailDialog } from "@/components/pages/owner/events/EventDetailDialog";
import { EventsStatsRow } from "@/components/pages/owner/events/EventsStatsRow";
import { EventsEmptyState } from "@/components/pages/owner/events/EventsEmptyState";
import { STATUS_OPTIONS, stateOf } from "@/components/pages/owner/events/eventsConfig";
import { OwnerFilterButton, OwnerHero, OwnerPillTabs, OwnerSearch, OwnerSelect } from "@/components/pages/owner/shared/ownerKit";
import { PERIODS, inPeriod } from "@/components/pages/owner/shared/period";
import { usePendingEventRequestCount } from "@/api/eventRequestsApi";
import { useBookings } from "@/hooks/useBookings";
import { useEventCatalog } from "@/hooks/useEventCatalog";
import useEvents from "@/hooks/public/useEvents";
import { STATUS, seatsTaken } from "@/lib/bookingUtils";
import { OWNER_PATHS } from "@/routes/paths";
import useDebouncedValue from "@/hooks/useDebouncedValue";

/** Owner → Events: create, edit, publish and remove the events guests can book on the website. */
export default function EventsModule() {
  const navigate = useNavigate();
  const { bookings } = useBookings();
  const pendingRequests = usePendingEventRequestCount();
  const { addEvent, updateEvent, removeEvent } = useEventCatalog();
  const events = useEvents({ includeDrafts: true });
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const debouncedQ = useDebouncedValue(q);
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [period, setPeriod] = useState("all");
  const [form, setForm] = useState({ open: false, event: null });
  const [toDelete, setToDelete] = useState(null);
  const [detailId, setDetailId] = useState(null);
  const [notice, setNotice] = useState("");

  const eventBookings = useMemo(() => bookings.filter((b) => b.kind === "event"), [bookings]);
  const pendingFor = (id) => eventBookings.filter((b) => b.eventId === id && (b.status === STATUS.PENDING || b.status === STATUS.WAITLIST)).length;
  const bookingsFor = (id) => eventBookings.filter((b) => b.eventId === id).length;

  const stats = useMemo(() => {
    const live = events.filter((e) => e.published !== false && !e.ended);
    const past = events.filter((e) => e.ended);
    return {
      total: events.length,
      totalThisMonth: events.filter((e) => inPeriod(e.date, "month")).length,
      upcoming: live.length,
      upcomingThisMonth: live.filter((e) => inPeriod(e.date, "month")).length,
      past: past.length,
      drafts: events.filter((e) => e.published === false).length,
      attendees: events.reduce((s, e) => s + seatsTaken(e.id, bookings), 0),
      needs: eventBookings.filter((b) => b.status === STATUS.PENDING || b.status === STATUS.WAITLIST).length,
    };
  }, [events, bookings, eventBookings]);

  const types = useMemo(() => [...new Set(events.map((e) => e.cat).filter(Boolean))], [events]);

  const rows = useMemo(() => {
    const term = debouncedQ.trim().toLowerCase();
    return events
      .filter((e) => tab === "all" || (tab === "upcoming" && !e.ended && e.published !== false) || (tab === "past" && e.ended) || (tab === "draft" && e.published === false))
      .filter((e) => statusFilter === "all" || (statusFilter === "published" && e.published !== false) || (statusFilter === "draft" && e.published === false) || (statusFilter === "ended" && e.ended) || (statusFilter === "soldout" && e.state === "soldout" && !e.ended))
      .filter((e) => typeFilter === "all" || e.cat === typeFilter)
      .filter((e) => inPeriod(e.date, period))
      .filter((e) => !term || `${e.title} ${e.cat}`.toLowerCase().includes(term))
      .sort((a, b) => (tab === "past" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
  }, [events, tab, debouncedQ, statusFilter, typeFilter, period]);

  const filtersOn = q !== "" || statusFilter !== "all" || typeFilter !== "all" || period !== "all";
  const clearFilters = () => { setQ(""); setStatusFilter("all"); setTypeFilter("all"); setPeriod("all"); };

  const errText = (err) => err?.response?.data?.message || err?.message || "Something went wrong. Please try again.";

  const save = async (fields) => {
    setSaving(true); setFormError("");
    try {
      if (form.event) await updateEvent(form.event.id, fields); else await addEvent(fields);
      setForm({ open: false, event: null });
      setNotice("");
      setTab(fields.published ? "upcoming" : "draft"); // show the event the owner just saved
      clearFilters();
    } catch (err) {
      setFormError(errText(err));
    } finally {
      setSaving(false);
    }
  };

  const openForm = (event = null) => { setFormError(""); setDetailId(null); setForm({ open: true, event }); };

  const togglePublished = async (e) => {
    try { await updateEvent(e.id, { published: e.published === false }); } catch (err) { setNotice(errText(err)); }
  };

  const confirmDelete = async () => {
    const target = toDelete;
    setToDelete(null);
    try { await removeEvent(target.id); } catch (err) { setNotice(errText(err)); }
  };

  const askDelete = (e) => {
    setDetailId(null);
    if (bookingsFor(e.id) > 0) {
      setNotice(`“${e.title}” already has ${bookingsFor(e.id)} booking${bookingsFor(e.id) === 1 ? "" : "s"}, so it can't be deleted. Unpublish it to hide it from guests, and cancel the bookings from the Bookings page if needed.`);
      return;
    }
    setNotice(""); setToDelete(e);
  };

  const detail = events.find((e) => e.id === detailId) || null;
  const tabs = [
    { id: "all", label: "All Events", count: stats.total, icon: CalendarDays },
    { id: "upcoming", label: "Upcoming", count: stats.upcoming, icon: CalendarCheck },
    { id: "past", label: "Past", count: stats.past, icon: History },
    { id: "draft", label: "Drafts", count: stats.drafts, icon: EyeOff },
  ];

  return (
    <div className="space-y-5">
      <OwnerHero title="Our Events" subtitle="Special events, great food and unforgettable moments. Explore our upcoming and past events.">
        <Button type="button" variant="outline" onClick={() => navigate(OWNER_PATHS.eventRequests)} className="h-10 rounded-full bg-card px-5 text-sm font-bold">
          <ClipboardList className="size-4" />Event Requests{pendingRequests > 0 && <span className="rounded-full bg-orange-500 px-1.5 text-[10px] font-bold leading-4 text-white">{pendingRequests}</span>}
        </Button>
        <Button type="button" onClick={() => openForm()} className="h-10 rounded-full bg-primary px-5 text-sm font-bold text-white shadow-md shadow-primary/25 hover:bg-primary-600">
          <Plus className="size-4" />Create Event
        </Button>
      </OwnerHero>

      <EventsStatsRow stats={stats} onViewHistory={() => setTab("past")} />

      <div className="flex flex-wrap items-center gap-3">
        <OwnerSearch value={q} onChange={setQ} placeholder="Search by event name, type..." label="Search events" />
        <OwnerSelect label="Filter by status" value={statusFilter} onChange={setStatusFilter} options={STATUS_OPTIONS} />
        <OwnerSelect label="Filter by type" value={typeFilter} onChange={setTypeFilter} options={[["all", "All Types"], ...types.map((t) => [t, t])]} />
        <OwnerSelect label="Filter by date" value={period} onChange={setPeriod} options={PERIODS} />
        <OwnerFilterButton active={filtersOn} onClick={clearFilters} />
      </div>

      <OwnerPillTabs tabs={tabs} value={tab} onChange={setTab} />

      {notice && (
        <Alert variant="warning" className="pr-24">
          <AlertDescription>{notice}</AlertDescription>
          <AlertAction><Button type="button" variant="ghost" size="xs" onClick={() => setNotice("")} className="font-bold">Dismiss</Button></AlertAction>
        </Alert>
      )}

      {rows.length === 0 ? (
        <EventsEmptyState noEvents={events.length === 0} onCreate={() => openForm()} />
      ) : (
        <ul className="space-y-3">
          {rows.map((e) => (
            <EventRow
              key={e.id}
              e={e}
              taken={seatsTaken(e.id, bookings)}
              pending={pendingFor(e.id)}
              state={stateOf(e)}
              onViewDetails={() => setDetailId(e.id)}
              onManage={() => openForm(e)}
              onViewReport={() => navigate(OWNER_PATHS.bookings)}
            />
          ))}
        </ul>
      )}

      <EventDetailDialog
        detail={detail}
        taken={detail ? seatsTaken(detail.id, bookings) : 0}
        pending={detail ? pendingFor(detail.id) : 0}
        onClose={() => setDetailId(null)}
        onEdit={() => openForm(detail)}
        onTogglePublished={() => togglePublished(detail)}
        onViewBookings={() => navigate(OWNER_PATHS.bookings)}
        onDelete={() => askDelete(detail)}
      />

      <EventFormModal
        open={form.open}
        onOpenChange={(o) => !o && setForm({ open: false, event: null })}
        event={form.event}
        seatsTaken={form.event ? seatsTaken(form.event.id, bookings) : 0}
        onSave={save}
        saving={saving}
        serverError={formError}
      />
      <ConfirmModal
        open={!!toDelete}
        onOpenChange={(o) => !o && setToDelete(null)}
        title="Delete this event?"
        description={toDelete ? `“${toDelete.title}” will be removed from your website. This can't be undone.` : ""}
        confirmText="Delete event"
        onConfirm={confirmDelete}
      />
    </div>
  );
}
