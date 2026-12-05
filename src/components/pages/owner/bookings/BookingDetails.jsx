import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  BOOKING_KINDS,
  STATUS,
  fmtDate,
  fmtStamp,
  inr,
} from "@/lib/bookingUtils";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  CalendarDays,
  Check,
  Clock3,
  Download,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  Star,
  Ticket,
  Users,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { DotBadge } from "@/components/pages/owner/shared/ownerKit";
import { KIND_ICON } from "@/components/pages/public/booking/bookingConst";
import {
  actionsFor,
  downloadSummary,
  initials,
  reasonOf,
  tileTone,
} from "@/components/pages/owner/bookings/bookingsUtils";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function InfoTile({ icon: Icon, label, value, className }) {
  return (
    <div className={cn("rounded-xl border border-border bg-muted/40 p-3", className)}>
      <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground"><Icon className="size-3.5 text-primary" />{label}</p>
      <p className="mt-1 text-sm font-bold text-foreground">{value}</p>
    </div>
  );
}

export const closeBtn = <Button variant="ghost" size="icon-sm" className="absolute right-3 top-3 rounded-full text-white hover:bg-white/20 hover:text-white" />;

export function DetailsBody({ booking: b, startLabel, onClose, onAction }) {
  const [pending, setPending] = useState(() => actionsFor(b).find((a) => a.reasons && a.label === startLabel) || null); // action waiting for a reason
  const [error, setError] = useState("");
  const run = async (action, reason) => {
    const res = await onAction(b.id, action.to, reason);
    if (!res.ok) { setError(res.error); return; }
    setPending(null); setError(""); onClose();
  };
  const reason = [STATUS.CANCELLED, STATUS.DECLINED, STATUS.NO_SHOW].includes(b.status) ? reasonOf(b) : "";
  const Icon = KIND_ICON[b.kind] || KIND_ICON.default;
  const acts = actionsFor(b);
  return (
    <div>
      <div className={cn("relative flex items-center gap-4 bg-gradient-to-br p-5 pr-14 text-white", tileTone[b.kind] || tileTone.table)}>
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30"><Icon className="size-6" /></span>
        <div className="min-w-0">
          <DialogTitle className="truncate text-lg font-bold text-white">{b.kind === "table" ? `Table for ${b.guests}` : b.eventTitle}</DialogTitle>
          <DialogDescription className="text-xs text-white/80">{b.id} · {BOOKING_KINDS[b.kind].label} · requested {fmtStamp(b.createdAt)}</DialogDescription>
        </div>
        <DialogClose render={closeBtn}><X className="size-4" /><span className="sr-only">Close</span></DialogClose>
      </div>

      <div className="max-h-[56vh] space-y-4 overflow-y-auto p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold text-muted-foreground">Current status</p>
          <DotBadge status={b.status} />
        </div>

        {reason && (
          <Alert variant="destructive"><ShieldAlert /><AlertTitle>Reason</AlertTitle><AlertDescription>{reason}</AlertDescription></Alert>
        )}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <InfoTile icon={CalendarDays} label="Date" value={fmtDate(b.date, { weekday: "short", day: "numeric", month: "short" })} />
          <InfoTile icon={Clock3} label="Time" value={b.time} />
          <InfoTile icon={Users} label="Guests" value={b.guests} className="col-span-2 sm:col-span-1" />
          {b.tableLabel && <InfoTile icon={MapPin} label="Table" value={`${b.tableLabel}${b.section ? ` · ${b.section}` : ""}`} className="col-span-2 sm:col-span-3" />}
          {b.kind === "event" && <InfoTile icon={Ticket} label="Amount" value={`${inr(b.total)} (${inr(b.pricePerPerson)} × ${b.guests}) · ${b.payment}${b.paid ? " ✓ paid" : ""}`} className="col-span-2 sm:col-span-3" />}
          {b.occasion && <InfoTile icon={Star} label="Occasion" value={b.occasion} className="col-span-2 sm:col-span-3" />}
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-border p-3">
          <Avatar className="size-11"><AvatarFallback className="bg-primary-100 text-sm font-bold text-primary-600">{initials(b.name)}</AvatarFallback></Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-foreground">{b.name}</p>
            <p className="truncate text-xs text-muted-foreground">{b.phone}{b.email ? ` · ${b.email}` : ""}</p>
          </div>
          <div className="flex shrink-0 gap-1.5">
            <a href={`tel:${b.phone}`} aria-label="Call guest" className={cn(buttonVariants({ variant: "outline", size: "icon-lg" }), "rounded-full text-primary-700")}><Phone className="size-4" /></a>
            {b.email && <a href={`mailto:${b.email}`} aria-label="Email guest" className={cn(buttonVariants({ variant: "outline", size: "icon-lg" }), "rounded-full text-primary-700")}><Mail className="size-4" /></a>}
          </div>
        </div>

        {b.note && <Alert variant="warning"><AlertTitle>Guest note</AlertTitle><AlertDescription>{b.note}</AlertDescription></Alert>}

        {b.preorder && (
          <div className="rounded-2xl border border-border p-3">
            <p className="mb-2 flex items-center justify-between text-xs font-bold text-foreground"><span>Pre-order</span><span className="text-muted-foreground">{inr(b.preorderTotal)} · pay at table</span></p>
            <ul className="space-y-1 text-xs text-muted-foreground">{b.preorder.map((l) => <li key={l.id} className="flex justify-between"><span>{l.qty} × {l.name}</span><span className="font-semibold text-foreground">{inr(l.qty * l.price)}</span></li>)}</ul>
          </div>
        )}

        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Activity</p>
          <ol className="relative space-y-3 border-l-2 border-primary-100 pl-4">
            {(b.history || []).map((h, i) => (
              <li key={i} className="relative text-xs">
                <span className="absolute -left-[21px] top-1 size-2.5 rounded-full bg-primary ring-4 ring-card" />
                <p className="font-bold text-foreground">{h.status}</p>
                <p className="text-muted-foreground">{h.by} · {fmtStamp(h.at)}{h.reason ? ` · ${h.reason}` : ""}</p>
              </li>
            ))}
          </ol>
        </div>

        {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
      </div>

      <div className="border-t border-border bg-muted/30 p-4">
        {pending ? (
          <div className="space-y-3">
            <p className="text-xs font-bold text-foreground">Reason for “{pending.label}” <span className="font-medium text-muted-foreground">(shown to the guest)</span></p>
            <div className="flex flex-wrap gap-2">{pending.reasons.map((r) => <Button key={r} type="button" variant="outline" onClick={() => run(pending, r)} className="h-9 rounded-full bg-card px-4 text-xs font-semibold">{r}</Button>)}</div>
            <Button type="button" variant="ghost" onClick={() => setPending(null)} className="h-8 rounded-full px-3 text-xs">← Back</Button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-end gap-2">
            {acts.length === 0 && <p className="mr-auto text-xs text-muted-foreground">No further actions for this booking.</p>}
            <Button type="button" variant="outline" onClick={() => downloadSummary(b)} className="mr-auto h-10 rounded-full px-4 text-xs font-bold"><Download className="size-4" />Summary</Button>
            {acts.map((a) => (
              <Button key={a.label} type="button" variant={a.tone === "primary" ? "default" : a.tone === "danger" ? "destructive" : "outline"} onClick={() => (a.reasons ? setPending(a) : run(a))} className="h-10 rounded-full px-5 text-xs font-bold">
                {a.tone === "primary" ? <Check className="size-4" /> : <X className="size-4" />}{a.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function DetailsDialog({ sel, booking, onClose, onAction }) {
  return (
    <Dialog open={!!booking} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent showCloseButton={false} className="gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-lg">
        {booking && <DetailsBody key={`${booking.id}:${sel?.action || ""}`} booking={booking} startLabel={sel?.action} onClose={onClose} onAction={onAction} />}
      </DialogContent>
    </Dialog>
  );
}
