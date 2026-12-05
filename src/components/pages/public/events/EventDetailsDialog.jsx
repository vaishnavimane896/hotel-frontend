import { CalendarDays, Clock3, MapPin, Ticket } from "lucide-react";
import SmartImage from "@/components/common/SmartImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useBusiness } from "@/hooks/public/useBusiness";
import { inr } from "@/lib/bookingUtils";
import { SeatsBadge } from "./EventBadges";
import useEvents, { reserveLabel } from "../../../../hooks/public/useEvents";
import { EVENT_ICONS } from "./eventsIcons";

export default function EventDetailsDialog({ event: base, open, onOpenChange, onBook }) {
  const biz = useBusiness();
  const live = useEvents().find((e) => e.id === base?.id) || base; // live seat count
  if (!live) return null;
  const e = live;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] gap-0 overflow-y-auto p-0 sm:max-w-3xl">
        <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-52 md:min-h-full">
            <SmartImage src={e.image} alt={e.title} className="absolute inset-0 size-full" />
            <Badge className="absolute bottom-4 left-4 bg-foreground/80 text-background backdrop-blur">{e.tag}</Badge>
          </div>
          <div className="flex flex-col gap-5 p-5 sm:p-7">
            <div className="pr-8">
              <DialogTitle className="text-2xl font-extrabold tracking-tight">{e.title}</DialogTitle>
              <DialogDescription className="mt-2 text-sm leading-relaxed">{e.desc}</DialogDescription>
            </div>
            <ul className="grid gap-2.5 rounded-xl border bg-secondary/40 p-4 text-sm">
              <li className="flex gap-3"><CalendarDays className="mt-0.5 size-4 shrink-0 text-primary" />{e.parts.weekday}, {e.parts.day} {e.parts.monthName} {e.date.slice(0, 4)}{e.when ? ` · ${e.when}` : ""}</li>
              <li className="flex gap-3"><Clock3 className="mt-0.5 size-4 shrink-0 text-primary" />{e.time}</li>
              <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" />{[biz.name, biz.address].filter(Boolean).join(", ")}</li>
            </ul>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">What to expect</p>
              <div className="flex flex-wrap gap-2">
                {e.features.map(({ icon, label }) => {
                  const Icon = EVENT_ICONS[icon];
                  return <span key={label} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium">{Icon && <Icon className="size-3.5 text-primary" />}{label}</span>;
                })}
              </div>
            </div>
            <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t pt-4">
              <div>
                <p className="flex items-center gap-1.5 text-xl font-extrabold"><Ticket className="size-4 text-primary" />{inr(e.price)}<span className="text-xs font-normal text-muted-foreground">/ person</span></p>
                <SeatsBadge event={e} className="mt-1.5" />
              </div>
              <Button disabled={e.ended} onClick={() => onBook(e)} className="h-11 rounded-full px-6 font-semibold">{reserveLabel(e)}</Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
