import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import PageContainer from "@/components/common/PageContainer";
import EventsHero from "@/components/pages/public/events/EventsHero";
import PrivateEventsBand from "@/components/pages/public/events/PrivateEventsBand";
import { EventActionsProvider } from "@/components/pages/public/events/EventActionsProvider";
import { useEventActions } from "@/components/pages/public/events/EventActionsContext";
import { Button } from "@/components/ui/button";
import { PUBLIC_MENU } from "@/data/public/publicNav";
import EventCard from "@/components/pages/public/events/EventCard";
import useEvents from "@/hooks/public/useEvents";
import { usePublicEvents } from "@/api/eventsApi";
import { cn } from "@/lib/utils";

/** /events?plan=private (from Services links) opens the private-event inquiry straight away. */
function PlanFromUrl() {
  const { openPrivateInquiry } = useEventActions();
  const [params, setParams] = useSearchParams();
  const plan = params.get("plan");
  useEffect(() => {
    if (plan !== "private") return;
    openPrivateInquiry();
    setParams((cur) => { const next = new URLSearchParams(cur); next.delete("plan"); return next; }, { replace: true });
  }, [plan, openPrivateInquiry, setParams]);
  return null;
}

function EventsContent() {
  const { openDetails, openBooking } = useEventActions();
  const events = useEvents();
  const { isLoading, isError } = usePublicEvents();
  const [cat, setCat] = useState("All");
  const upcoming = useMemo(() => events.filter((e) => !e.ended), [events]);
  const cats = useMemo(() => ["All", ...new Set(upcoming.map((e) => e.cat).filter(Boolean))], [upcoming]);
  const shown = cat === "All" ? upcoming : upcoming.filter((e) => e.cat === cat);

  return (
    <>
      <PlanFromUrl />
      <EventsHero />
      <section id="browse-events" className="scroll-mt-20 pt-6" aria-label="Upcoming events">
        <PageContainer>
          {isLoading ? (
            <p className="py-14 text-center text-sm text-muted-foreground" role="status">Loading events…</p>
          ) : isError && upcoming.length === 0 ? (
            <p className="py-14 text-center text-sm text-muted-foreground" role="alert">We couldn&apos;t load the events right now. Please refresh in a moment.</p>
          ) : upcoming.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed bg-card px-6 py-14 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary"><CalendarDays className="size-6" /></span>
              <h2 className="text-lg font-bold">No upcoming events right now</h2>
              <p className="max-w-sm text-sm text-muted-foreground">Nothing is scheduled at the moment. Check back soon, or look through the menu in the meantime.</p>
              <Button variant="outline" nativeButton={false} render={<Link to={PUBLIC_MENU} />} className="rounded-full px-5">Browse menu</Button>
            </div>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight">Upcoming events</h2>
                  <p className="text-sm text-muted-foreground">{upcoming.length} event{upcoming.length === 1 ? "" : "s"} coming up</p>
                </div>
                {cats.length > 2 && (
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Filter events by category">
                    {cats.map((c) => (
                      <Button variant="unstyled" key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
                        className={cn("rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors", cat === c ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-primary/50")}>{c}</Button>
                    ))}
                  </div>
                )}
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((e) => <EventCard key={e.id} event={e} onDetails={openDetails} onBook={openBooking} />)}
              </div>
            </>
          )}
        </PageContainer>
      </section>
      <PrivateEventsBand />
    </>
  );
}

export default function EventsPage() {
  return <EventActionsProvider><EventsContent /></EventActionsProvider>;
}
