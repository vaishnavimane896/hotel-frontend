import { Clock3, Ticket } from "lucide-react";
import SmartImage from "@/components/common/SmartImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { inr } from "@/lib/bookingUtils";
import { DateChip, SeatsBadge } from "./EventBadges";
import { reserveLabel } from "@/hooks/public/useEvents";

/** One event in a grid. `event` comes from useEvents() (already has parts / left / state / ended). */
export default function EventCard({ event: e, onDetails, onBook }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md">
      <Button variant="unstyled" type="button" onClick={() => onDetails(e)} className="relative block aspect-[16/10] w-full overflow-hidden text-left" aria-label={`View details of ${e.title}`}>
        <SmartImage src={e.image} alt={e.title} className="size-full transition-transform duration-500 group-hover:scale-105" />
        <DateChip parts={e.parts} className="absolute left-3 top-3" />
        {e.tag && <Badge className="absolute bottom-3 left-3 bg-foreground/80 text-background backdrop-blur">{e.tag}</Badge>}
        {e.when && <Badge className="absolute right-3 top-3 bg-primary text-primary-foreground">{e.when}</Badge>}
      </Button>
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div>
          <h3 className="text-lg font-extrabold leading-snug tracking-tight">{e.title}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><Clock3 className="size-3.5" />{e.parts.weekday}, {e.parts.day} {e.parts.monthName} · {e.time}</p>
        </div>
        {e.desc && <p className="line-clamp-2 text-sm text-muted-foreground">{e.desc}</p>}
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <p className="flex items-center gap-1.5 text-base font-extrabold"><Ticket className="size-4 text-primary" />{inr(e.price)}<span className="text-xs font-normal text-muted-foreground">/ person</span></p>
          <SeatsBadge event={e} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button type="button" variant="outline" onClick={() => onDetails(e)} className="h-10 rounded-full font-semibold">Details</Button>
          <Button type="button" disabled={e.ended} onClick={() => onBook(e)} className="h-10 rounded-full font-semibold">{reserveLabel(e)}</Button>
        </div>
      </div>
    </article>
  );
}
