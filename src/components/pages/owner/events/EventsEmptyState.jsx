import { CalendarPlus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function EventsEmptyState({ noEvents, onCreate }) {
  return (
  <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-6 py-16 text-center shadow-sm">
    <span className="flex size-12 items-center justify-center rounded-full bg-primary-50 text-primary"><CalendarPlus className="size-6" /></span>
    <h2 className="text-base font-bold">{noEvents ? "No events yet" : "No events in this view"}</h2>
    <p className="max-w-sm text-sm text-muted-foreground">{noEvents ? "Create your first event — once published it appears on your website and guests can reserve seats." : "Try another tab or clear the filters."}</p>
    {noEvents && <Button type="button" onClick={onCreate} className="rounded-full bg-primary font-bold text-white hover:bg-primary-600"><Plus className="size-4" />Create Event</Button>}
  </div>
  );
}
