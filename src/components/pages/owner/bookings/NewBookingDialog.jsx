import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  CalendarPlus,
  Minus,
  Plus,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectField } from "@/components/ui/select-field";
import {
  SEATING_PREFERENCES,
  addDaysISO,
  localISO,
  slotsFor,
} from "@/lib/bookingUtils";
import { Textarea } from "@/components/ui/textarea";
import { closeBtn } from "@/components/pages/owner/bookings/BookingDetails";
import { cn } from "@/lib/utils";
import { tileTone } from "@/components/pages/owner/bookings/bookingsUtils";
import { useMemo, useState } from "react";

/** Owner creates a table booking by phone / walk-in. Uses the same createBooking() as the website. */
export default function NewBookingDialog({ open, onOpenChange, bookings, tables, createBooking }) {
  const blank = { name: "", phone: "", guests: "2", date: localISO(), time: "", section: "Any", note: "" };
  const [f, setF] = useState(blank);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF((cur) => ({ ...cur, [k]: v, ...(k !== "time" && k !== "name" && k !== "phone" && k !== "note" ? { time: "" } : {}) }));
  const slots = useMemo(() => slotsFor({ tables, bookings, date: f.date, guests: Number(f.guests) || 1, section: f.section }), [tables, bookings, f.date, f.guests, f.section]);
  const free = slots.filter((s) => !s.past && !s.soldOut);
  const guests = Number(f.guests) || 1;

  const submit = async () => {
    if (f.name.trim().length < 2) return setError("Enter the guest's name.");
    if (f.phone.replace(/\D/g, "").length < 10) return setError("Enter a valid phone number.");
    if (!f.time) return setError("Pick a time slot.");
    setBusy(true); setError("");
    const res = await createBooking({ kind: "table", name: f.name, phone: f.phone, email: "", guests: Number(f.guests), date: f.date, time: f.time, section: f.section, note: f.note });
    setBusy(false);
    if (!res.ok) return setError(res.error);
    setF(blank); onOpenChange(false);
  };
  const lbl = "text-xs font-bold text-foreground";
  const field = "h-10 rounded-xl";
  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) { setError(""); setF(blank); } onOpenChange(o); }}>
      <DialogContent showCloseButton={false} className="gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-lg">
        <div className={cn("relative flex items-center gap-4 bg-gradient-to-br p-5 pr-14 text-white", tileTone.table)}>
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30"><CalendarPlus className="size-6" /></span>
          <div className="min-w-0">
            <DialogTitle className="text-lg font-bold text-white">New table booking</DialogTitle>
            <DialogDescription className="text-xs text-white/80">For phone calls and walk-ins. It starts as Pending so you can confirm it.</DialogDescription>
          </div>
          <DialogClose render={closeBtn}><X className="size-4" /><span className="sr-only">Close</span></DialogClose>
        </div>

        <div className="max-h-[60vh] space-y-4 overflow-y-auto p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5"><Label htmlFor="nb-name" className={lbl}>Guest name</Label><Input id="nb-name" value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Aarav Sharma" className={field} /></div>
            <div className="space-y-1.5"><Label htmlFor="nb-phone" className={lbl}>Phone</Label><Input id="nb-phone" value={f.phone} onChange={(e) => set("phone", e.target.value)} inputMode="tel" placeholder="10-digit number" className={field} /></div>
            <div className="space-y-1.5">
              <Label className={lbl}>Guests</Label>
              <div className="flex h-10 items-center justify-between rounded-xl border border-border px-1.5">
                <Button type="button" variant="ghost" size="icon-sm" disabled={guests <= 1} onClick={() => set("guests", String(guests - 1))} aria-label="Fewer guests" className="rounded-lg"><Minus className="size-4" /></Button>
                <span className="text-sm font-bold tabular-nums" aria-live="polite">{guests}</span>
                <Button type="button" variant="ghost" size="icon-sm" disabled={guests >= 20} onClick={() => set("guests", String(guests + 1))} aria-label="More guests" className="rounded-lg"><Plus className="size-4" /></Button>
              </div>
            </div>
            <div className="space-y-1.5"><Label htmlFor="nb-date" className={lbl}>Date</Label><Input id="nb-date" type="date" min={localISO()} max={addDaysISO(60)} value={f.date} onChange={(e) => set("date", e.target.value)} className={field} /></div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="nb-seat" className={lbl}>Seating</Label>
              <SelectField id="nb-seat" value={f.section} onChange={(e) => set("section", e.target.value)} className={field}>{SEATING_PREFERENCES.map((s) => <option key={s}>{s}</option>)}</SelectField>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between"><Label className={lbl}>Time</Label><span className="text-[11px] font-medium text-muted-foreground">{free.length} slot{free.length === 1 ? "" : "s"} free</span></div>
            {free.length === 0 ? (
              <p className="rounded-xl border border-dashed border-border p-4 text-center text-xs text-muted-foreground">No free tables for this date and party size.</p>
            ) : (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {free.map((s) => (
                  <Button key={s.time} type="button" size="sm" variant={f.time === s.time ? "default" : "outline"} aria-pressed={f.time === s.time} onClick={() => set("time", s.time)} className="h-9 rounded-full text-xs font-bold">{s.time}</Button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-1.5"><Label htmlFor="nb-note" className={lbl}>Note <span className="font-medium text-muted-foreground">(optional)</span></Label><Textarea id="nb-note" rows={2} value={f.note} onChange={(e) => set("note", e.target.value)} placeholder="Allergies, occasion, seating request…" className="min-h-0 rounded-xl" /></div>

          {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
        </div>

        <div className="flex justify-end gap-2 border-t border-border bg-muted/30 p-4">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="h-10 rounded-full px-5 text-sm font-bold">Close</Button>
          <Button type="button" disabled={busy} onClick={submit} className="h-10 rounded-full bg-primary px-6 text-sm font-bold text-white shadow-md shadow-primary/25 hover:bg-primary-600">{busy ? "Adding…" : "Add booking"}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
