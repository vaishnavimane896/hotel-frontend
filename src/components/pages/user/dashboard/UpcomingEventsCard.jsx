import { CalendarDays, Clock3 } from "lucide-react";
import SmartImage from "@/components/common/SmartImage";
import { Button } from "@/components/ui/button";
import { SeatsBadge } from "@/components/pages/public/events/EventBadges";
import useEvents from "@/hooks/public/useEvents";
import { inr } from "@/lib/bookingUtils";
import { USER_PATHS } from "@/routes/paths";
import { useNavigate } from "react-router-dom";
import Panel from "./Panel";

/** Next few published events on the customer's home, linking to the Events page to book. */
export default function UpcomingEventsCard() {
  const navigate = useNavigate();
  const next = useEvents().filter((e) => !e.ended).slice(0, 3);

  return (
    <Panel title="Upcoming Events" icon={CalendarDays} to={USER_PATHS.events}>
      {next.length === 0 ? (
        <p className="py-4 text-center text-sm text-muted-foreground">
          No events are scheduled right now. Check back soon!
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {next.map((e) => (
            <li
              key={e.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-primary-100 bg-[#f8fafc]"
            >
              {/* Fixed-size image box */}
              <div className="h-36 w-full shrink-0 overflow-hidden bg-slate-100">
                <SmartImage
                  src={e.image}
                  alt={e.title}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="flex flex-1 flex-col gap-1.5 p-3">
                <p className="truncate text-[14px] font-extrabold text-foreground">{e.title}</p>

                <p className="flex items-center gap-1.5 text-xs text-slate-600">
                  <Clock3 className="size-3.5 shrink-0 text-primary" />
                  {e.parts.weekday}, {e.parts.day} {e.parts.monthName} · {e.time}
                </p>

                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold">
                    {inr(e.price)}
                    <span className="text-[11px] font-normal text-muted-foreground"> / person</span>
                  </span>
                  <SeatsBadge event={e} />
                </div>

                <Button
                  type="button"
                  size="sm"
                  onClick={() => navigate(USER_PATHS.events)}
                  className="mt-1 h-8 rounded-lg bg-primary text-xs font-bold text-white hover:bg-primary-600"
                >
                  View &amp; book
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}