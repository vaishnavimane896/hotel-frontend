import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const STATE = {
  open: { text: (e) => `${e.left} seats left`, cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  few: { text: (e) => `Only ${e.left} left`, cls: "bg-amber-50 text-amber-700 border-amber-200" },
  soldout: { text: () => "Sold out · waitlist", cls: "bg-sky-50 text-sky-700 border-sky-200" },
  ended: { text: () => "Ended", cls: "bg-muted text-muted-foreground border-border" },
};

export function SeatsBadge({ event, className }) {
  const s = STATE[event.state];
  return <Badge variant="outline" className={cn("h-6 font-semibold", s.cls, className)}>{s.text(event)}</Badge>;
}

export function DateChip({ parts, className }) {
  return (
    <span className={cn("flex min-w-12 flex-col items-center rounded-lg bg-card px-2.5 py-1.5 leading-none shadow-sm", className)}>
      <span className="text-lg font-bold text-foreground">{parts.day}</span>
      <span className="mt-0.5 text-[10px] font-semibold tracking-wider text-primary">{parts.month}</span>
    </span>
  );
}
