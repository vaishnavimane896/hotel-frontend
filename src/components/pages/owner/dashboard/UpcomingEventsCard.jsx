import { Button } from "@/components/ui/button";
import { ChevronRight, PartyPopper } from "lucide-react";
import DesignCard from "@/components/common/DesignCard";
import { OWNER_PATHS } from "@/routes/paths";
import { inr as bookingInr } from "@/lib/bookingUtils";
import { motion } from "motion/react";

export default function UpcomingEventsCard({
  eventRequests,
  navigate,
  upcomingEvents,
}) {
  return (
    <>
      <DesignCard
        index
        art={null}
        icon={PartyPopper}
        title="Upcoming Events"
        desc={eventRequests ? `${eventRequests} booking request${eventRequests === 1 ? "" : "s"} waiting for your response` : "Published events and how full they are"}
        right={
          <div className="flex items-center gap-1">
            {eventRequests > 0 && (
              <Button variant="ghost" size="sm" onClick={() => navigate(OWNER_PATHS.bookings)} className="h-8 rounded-lg px-2 text-xs font-bold text-amber-700 hover:bg-amber-50 hover:text-amber-700">Review requests</Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => navigate(OWNER_PATHS.events)} className="h-8 gap-1 rounded-lg px-2 text-xs font-bold text-primary hover:bg-primary-50 hover:text-primary">
              Manage Events <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        }
      >
        {upcomingEvents.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-6 text-center">
            <p className="text-xs text-slate-400">No upcoming events are published.</p>
            <Button size="sm" onClick={() => navigate(OWNER_PATHS.events)} className="h-8 rounded-lg bg-primary px-3 text-xs font-bold text-white hover:bg-primary-600">Create an event</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {upcomingEvents.map((event, idx) => {
              const taken = event.capacity - event.left;
              const pct = event.capacity ? Math.min(100, Math.round((taken / event.capacity) * 100)) : 0;
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(OWNER_PATHS.events)}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && navigate(OWNER_PATHS.events)}
                  className="cursor-pointer rounded-2xl border border-slate-100 bg-slate-50 p-3 transition-all hover:border-primary-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex min-w-11 flex-col items-center rounded-lg bg-card px-2 py-1.5 leading-none shadow-sm">
                      <span className="text-base font-black">{event.parts.day}</span>
                      <span className="mt-0.5 text-[9px] font-bold tracking-wider text-primary">{event.parts.month}</span>
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-foreground">{event.title}</p>
                      <p className="truncate text-[10px] text-slate-400">{event.time} · {bookingInr(event.price)}/person</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="mb-1 flex justify-between text-[10px] font-semibold text-muted-foreground">
                      <span>{taken}/{event.capacity} seats</span>
                      <span className={pct >= 100 ? "text-rose-600" : ""}>{pct >= 100 ? "Sold out" : `${event.left} left`}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-gradient-to-r from-primary to-amber-400" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </DesignCard>
    </>
  );
}
