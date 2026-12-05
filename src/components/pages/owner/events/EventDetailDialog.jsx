import { Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
import SmartImage from "@/components/common/SmartImage";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { DotBadge } from "@/components/pages/owner/shared/ownerKit";
import { inr } from "@/lib/bookingUtils";
import { cn } from "@/lib/utils";
import { stateOf } from "./eventsConfig";

/** Quick-view dialog for one event (edit / publish / bookings / delete). */
export function EventDetailDialog({ detail, taken, pending, onClose, onEdit, onTogglePublished, onViewBookings, onDelete }) {
  const pct = detail?.capacity ? Math.min(100, Math.round((taken / detail.capacity) * 100)) : 0;
  return (
    <Dialog open={!!detail} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg overflow-hidden rounded-3xl p-0">
        {detail && (
          <div>
            <div className="relative h-44 w-full">
              <SmartImage src={detail.image} alt={detail.title} className="size-full" />
            </div>
            <div className="space-y-4 p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <DialogTitle className="text-lg font-bold text-foreground">{detail.title}</DialogTitle>
                  <DialogDescription className="mt-1 text-[11px]">{detail.parts.weekday}, {detail.parts.day} {detail.parts.monthName} · {detail.time} · {detail.cat || "Event"}</DialogDescription>
                </div>
                <DotBadge status={stateOf(detail)} />
              </div>
              {detail.desc && <p className="text-xs text-muted-foreground">{detail.desc}</p>}
              <div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-bold">{inr(detail.price)} <span className="font-normal text-muted-foreground">/ person</span></span>
                  <span className={cn("font-bold", pct >= 100 ? "text-rose-600" : "text-muted-foreground")}>{taken}/{detail.capacity} seats{pct >= 100 ? " · sold out" : ""}</span>
                </div>
                <Progress value={pct} />
              </div>
              {pending > 0 && <p className="text-xs font-semibold text-orange-600">{pending} request{pending === 1 ? "" : "s"} waiting for you</p>}
              <div className="flex flex-wrap gap-2 border-t border-border pt-4">
                <Button type="button" onClick={onEdit} className="h-10 rounded-full bg-primary px-4 text-xs font-bold text-white hover:bg-primary-600"><Pencil className="size-3.5" />Edit</Button>
                <Button type="button" variant="outline" onClick={onTogglePublished} className="h-10 rounded-full px-4 text-xs font-bold">
                  {detail.published === false ? <><Eye className="size-3.5" />Publish</> : <><EyeOff className="size-3.5" />Unpublish</>}
                </Button>
                <Button type="button" variant="outline" onClick={onViewBookings} className="h-10 rounded-full px-4 text-xs font-bold text-primary-700">Bookings</Button>
                <Button type="button" variant="ghost" onClick={onDelete} aria-label={`Delete ${detail.title}`} className="ml-auto h-10 rounded-full px-3 text-rose-600 hover:bg-rose-50 hover:text-rose-700"><Trash2 className="size-4" /></Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
