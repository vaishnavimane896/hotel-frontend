import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarCheck, CalendarPlus, CheckCircle2, ClipboardList, Clock3, History, IndianRupee, XCircle } from "lucide-react";
import { Alert, AlertAction, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EventRequestDialog } from "@/components/pages/owner/event-requests/EventRequestDialog";
import { EventRequestRow } from "@/components/pages/owner/event-requests/EventRequestRow";
import { REQUEST_TABS } from "@/components/pages/owner/event-requests/eventRequestsConfig";
import { OwnerFilterButton, OwnerHero, OwnerPillTabs, OwnerSearch, OwnerSelect, OwnerStat } from "@/components/pages/owner/shared/ownerKit";
import { PERIODS, inPeriod } from "@/components/pages/owner/shared/period";
import { requestErrorText, useEventRequestOptions, useOwnerEventRequests } from "@/api/eventRequestsApi";
import useDebouncedValue from "@/hooks/useDebouncedValue";
import { inr, localISO } from "@/lib/bookingUtils";
import { OWNER_PATHS } from "@/routes/paths";

const EMPTY = [];
const TAB_ICONS = { pending: Clock3, approved: CheckCircle2, completed: History, closed: XCircle, all: ClipboardList };

/** Owner → Event Requests: custom events guests designed themselves. Review, approve (the amount is worked out), decline, complete. */
export default function EventRequestsModule() {
  const navigate = useNavigate();
  const { data, isLoading, isError, error, refetch } = useOwnerEventRequests();
  const options = useEventRequestOptions({ scope: "owner" }).data;
  const requests = data ?? EMPTY;

  const [tab, setTab] = useState("pending");
  const [q, setQ] = useState("");
  const debouncedQ = useDebouncedValue(q);
  const [typeFilter, setTypeFilter] = useState("all");
  const [period, setPeriod] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const [notice, setNotice] = useState("");

  const today = localISO();
  const stats = useMemo(() => {
    const approved = requests.filter((r) => r.status === "Approved");
    return {
      total: requests.length,
      pending: requests.filter((r) => r.status === "Pending").length,
      upcoming: approved.filter((r) => r.date >= today).length,
      value: requests.filter((r) => r.status === "Approved" || r.status === "Completed").reduce((sum, r) => sum + (r.quote?.total || 0), 0),
      closed: requests.filter((r) => r.status === "Declined" || r.status === "Cancelled").length,
    };
  }, [requests, today]);

  const types = useMemo(() => [...new Set(requests.map((r) => r.eventType).filter(Boolean))], [requests]);
  const counts = useMemo(() => Object.fromEntries(REQUEST_TABS.map((t) => [t.id, requests.filter(t.match).length])), [requests]);

  const rows = useMemo(() => {
    const term = debouncedQ.trim().toLowerCase();
    const match = REQUEST_TABS.find((t) => t.id === tab)?.match ?? (() => true);
    const live = tab === "pending" || tab === "approved";
    return requests
      .filter(match)
      .filter((r) => typeFilter === "all" || r.eventType === typeFilter)
      .filter((r) => inPeriod(r.date, period))
      .filter((r) => !term || `${r.title} ${r.name} ${r.phone} ${r.id} ${r.eventType}`.toLowerCase().includes(term))
      .sort((a, b) => (live ? a.date.localeCompare(b.date) : b.createdAt - a.createdAt)); // soonest event first while it still needs work
  }, [requests, tab, debouncedQ, typeFilter, period]);

  const filtersOn = q !== "" || typeFilter !== "all" || period !== "all";
  const clearFilters = () => { setQ(""); setTypeFilter("all"); setPeriod("all"); };
  const selected = requests.find((r) => r.id === selectedId) || null;
  const tabs = REQUEST_TABS.map((t) => ({ id: t.id, label: t.label, count: counts[t.id], icon: TAB_ICONS[t.id] }));

  return (
    <div className="space-y-5">
      <OwnerHero title="Event Requests" subtitle="Events your guests designed themselves. Review each request, approve it and the amount is worked out.">
        <Button type="button" variant="outline" onClick={() => navigate(OWNER_PATHS.events)} className="h-10 rounded-full bg-card px-5 text-sm font-bold">
          <CalendarCheck className="size-4" />Restaurant events
        </Button>
      </OwnerHero>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <OwnerStat label="Waiting for approval" value={stats.pending} icon={Clock3} tone="orange">
          <span className={stats.pending ? "text-orange-600" : "text-emerald-600"}>{stats.pending ? "Needs your reply" : "All caught up"}</span>
        </OwnerStat>
        <OwnerStat label="Approved & upcoming" value={stats.upcoming} icon={CalendarCheck} tone="green">
          <span className="text-emerald-600">Confirmed for guests</span>
        </OwnerStat>
        <OwnerStat label="Approved value" value={inr(stats.value)} icon={IndianRupee} tone="primary">
          <span className="text-muted-foreground">Approved + completed</span>
        </OwnerStat>
        <OwnerStat label="Total requests" value={stats.total} icon={ClipboardList} tone="purple">
          <span className="text-muted-foreground">{stats.closed} declined or cancelled</span>
        </OwnerStat>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <OwnerSearch value={q} onChange={setQ} placeholder="Search by title, guest, phone or reference..." label="Search event requests" />
        <OwnerSelect label="Filter by event type" value={typeFilter} onChange={setTypeFilter} options={[["all", "All Types"], ...types.map((t) => [t, t])]} />
        <OwnerSelect label="Filter by event date" value={period} onChange={setPeriod} options={PERIODS} />
        <OwnerFilterButton active={filtersOn} onClick={clearFilters} />
      </div>

      <OwnerPillTabs tabs={tabs} value={tab} onChange={setTab} />

      {notice && (
        <Alert variant="success" className="pr-24">
          <AlertDescription>{notice}</AlertDescription>
          <AlertAction><Button type="button" variant="ghost" size="xs" onClick={() => setNotice("")} className="font-bold">Dismiss</Button></AlertAction>
        </Alert>
      )}

      {isLoading ? (
        <div className="space-y-3" role="status" aria-label="Loading event requests">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-28 w-full rounded-2xl" />)}</div>
      ) : isError && requests.length === 0 ? (
        <Alert variant="destructive" className="pr-24">
          <AlertDescription>{requestErrorText(error)}</AlertDescription>
          <AlertAction><Button type="button" variant="ghost" size="xs" onClick={() => refetch()} className="font-bold">Try again</Button></AlertAction>
        </Alert>
      ) : rows.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-6 py-16 text-center shadow-sm">
          <span className="flex size-12 items-center justify-center rounded-full bg-primary-50 text-primary"><CalendarPlus className="size-6" /></span>
          <h2 className="text-base font-bold">{requests.length === 0 ? "No event requests yet" : "No requests in this view"}</h2>
          <p className="max-w-sm text-sm text-muted-foreground">{requests.length === 0 ? "When a guest designs their own event (a birthday, reception or wedding), it shows up here for your approval." : "Try another tab or clear the filters."}</p>
        </div>
      ) : (
        <ul className="space-y-3">{rows.map((r) => <EventRequestRow key={r.id} request={r} onReview={() => setSelectedId(r.id)} />)}</ul>
      )}

      {selected && (
        <EventRequestDialog
          key={selected.id}
          request={selected}
          allRequests={requests}
          options={options}
          onClose={() => setSelectedId(null)}
          onDone={(message) => { setSelectedId(null); setNotice(message); }}
        />
      )}
    </div>
  );
}
