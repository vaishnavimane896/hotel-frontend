import { useState } from "react";
import { CalendarDays, CalendarPlus, CheckCircle2, Clock3, Loader2, MapPin, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";
import { Textarea } from "@/components/ui/textarea";
import { usePublicUi } from "@/context/public/publicUiStore";
import usePrefill from "@/hooks/public/usePrefill";
import { useBookings } from "@/hooks/useBookings";
import { usePersistentCollection } from "@/lib/usePersistentCollection";
import { useBusiness } from "@/hooks/public/useBusiness";
import { MAX_EVENT_SEATS_PER_BOOKING, addDaysISO, customerStatusCopy, inr, localISO } from "@/lib/bookingUtils";
import { downloadBookingIcs } from "@/lib/ics";
import { cn } from "@/lib/utils";
import { SeatsBadge } from "./EventBadges";

const PRIVATE_TYPES = ["Birthday", "Anniversary", "Family celebration", "Corporate gathering", "Private dining", "Other"];
const PRIVATE_TIMES = ["12:00 PM", "1:00 PM", "7:00 PM", "8:00 PM", "9:00 PM"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[6-9]\d{9}$/;

function Field({ id, label, error, hint, children }) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && <p role="alert" className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function Stepper({ value, onChange, min, max, label }) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full border bg-card p-1" role="group" aria-label={label}>
      <Button type="button" variant="ghost" size="icon-sm" className="rounded-full" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="Fewer"><Minus className="size-4" /></Button>
      <span className="w-10 text-center text-sm font-bold tabular-nums" aria-live="polite">{value}</span>
      <Button type="button" variant="ghost" size="icon-sm" className="rounded-full" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="More"><Plus className="size-4" /></Button>
    </div>
  );
}

/**
 * Event seat booking + private-event inquiry. Both write to the shared "bookings" collection.
 * Online (demo) payment confirms seats at once, pay-at-venue stays Pending until the restaurant confirms,
 * and a full event offers a waitlist.
 */
export default function EventBookingDialog({ event, privateInquiry = false, open, onOpenChange }) {
  const { openPanel } = usePublicUi();
  const { eventSeatsLeft, createBooking } = useBookings();
  const [profile, setProfile] = usePersistentCollection("user-profile", {});
  const prefill = usePrefill();
  const biz = useBusiness();

  const left = event ? eventSeatsLeft(event) : 0;
  const soldOut = !!event && left === 0;
  const maxSeats = soldOut ? MAX_EVENT_SEATS_PER_BOOKING : Math.max(1, Math.min(MAX_EVENT_SEATS_PER_BOOKING, left));

  const [guests, setGuests] = useState(privateInquiry ? 20 : Math.min(2, maxSeats));
  const [occasion, setOccasion] = useState(PRIVATE_TYPES[0]);
  const [reqDate, setReqDate] = useState("");
  const [reqTime, setReqTime] = useState(PRIVATE_TIMES[2]);
  const [payment, setPayment] = useState("venue");
  const [name, setName] = useState(prefill.name);
  const [phone, setPhone] = useState(prefill.phone);
  const [email, setEmail] = useState(prefill.email);
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState(null);

  const total = event ? event.price * guests : 0;
  const waitlist = !!event && (soldOut || guests > left);

  const errors = {
    name: name.trim().length < 2 ? "Please enter your name." : "",
    phone: !PHONE_RE.test(phone.replace(/\D/g, "").slice(-10)) ? "Enter a valid 10-digit mobile number." : "",
    email: email.trim() && !EMAIL_RE.test(email.trim()) ? "Enter a valid email address." : "",
    date: privateInquiry && (!reqDate || reqDate < localISO()) ? "Pick a future date." : "",
    guests: privateInquiry && (guests < 10 || guests > 150) ? "Private events host 10–150 guests." : "",
  };
  const show = (k) => (tried ? errors[k] : "");

  const submit = async (e) => {
    e.preventDefault();
    setTried(true); setServerError("");
    if (Object.values(errors).some(Boolean) || busy) return;
    setBusy(true);
    const res = await createBooking(privateInquiry
      ? { kind: "private", name, phone, email, guests, date: reqDate, time: reqTime, occasion, note }
      : { kind: "event", eventId: event.id, name, phone, email, guests, payment, note, allowWaitlist: waitlist });
    setBusy(false);
    if (!res.ok) { setServerError(res.error); return; }
    setProfile({ ...profile, name: name.trim(), phone: phone.trim(), email: email.trim() });
    setDone(res.booking);
  };

  const heading = done
    ? done.status === "Waitlist" ? "You're on the waitlist" : done.status === "Confirmed" ? "Seats confirmed" : privateInquiry ? "Inquiry sent" : "Seats requested"
    : privateInquiry ? "Plan a private event" : soldOut ? "Join the waitlist" : "Reserve your seats";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle className="text-2xl font-extrabold tracking-tight">{heading}</DialogTitle>
          <DialogDescription>
            {done ? customerStatusCopy(done)
              : privateInquiry ? "Tell us about your celebration. We'll reply with a tailored quote."
              : soldOut ? "This event is full. Join the waitlist and we'll confirm if seats open up."
              : "Pay at the venue; the restaurant will confirm your seats shortly."}
          </DialogDescription>
        </DialogHeader>

        {done ? (
          <div className="grid gap-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <CheckCircle2 className="size-8 text-emerald-600" />
              <p className="mt-2 font-bold">{done.eventTitle}</p>
              <p className="mt-1 text-sm text-muted-foreground">Reference <strong className="text-foreground">{done.id}</strong> · {done.guests} {done.guests === 1 ? "guest" : "guests"}{done.total ? ` · ${inr(done.total)} (${done.payment})` : ""}. Track it any time in My bookings.</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <Button onClick={() => { onOpenChange(false); openPanel("bookings"); }} className="h-11 rounded-full font-semibold">My bookings</Button>
              {done.status !== "Waitlist" && done.kind === "event"
                ? <Button variant="outline" onClick={() => downloadBookingIcs(done)} className="h-11 gap-2 rounded-full"><CalendarPlus className="size-4" />Add to calendar</Button>
                : <Button variant="outline" onClick={() => onOpenChange(false)} className="h-11 rounded-full">Close</Button>}
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-4">
            {event ? (
              <div className="rounded-xl border bg-secondary/40 p-4">
                <p className="font-bold">{event.title}</p>
                <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5 text-primary" />{event.parts.day} {event.parts.monthName} {event.date.slice(0, 4)}</span>
                  <span className="inline-flex items-center gap-1.5"><Clock3 className="size-3.5 text-primary" />{event.time}</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5 text-primary" />{biz.name}</span>
                </div>
                <SeatsBadge event={{ ...event, left, state: soldOut ? "soldout" : left <= 10 ? "few" : "open" }} className="mt-2" />
              </div>
            ) : null}

            {privateInquiry && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="pv-type" label="Celebration type">
                  <SelectField id="pv-type" value={occasion} onChange={(e) => setOccasion(e.target.value)} className="h-11 w-full">{PRIVATE_TYPES.map((t) => <SelectFieldOption key={t}>{t}</SelectFieldOption>)}</SelectField>
                </Field>
                <Field id="pv-date" label="Preferred date" error={show("date")}><Input id="pv-date" type="date" min={addDaysISO(1)} value={reqDate} onChange={(e) => setReqDate(e.target.value)} className="h-11" /></Field>
                <Field id="pv-time" label="Start time">
                  <SelectField id="pv-time" value={reqTime} onChange={(e) => setReqTime(e.target.value)} className="h-11 w-full">{PRIVATE_TIMES.map((t) => <SelectFieldOption key={t}>{t}</SelectFieldOption>)}</SelectField>
                </Field>
                <Field id="pv-guests" label="Expected guests" error={show("guests")}><Input id="pv-guests" type="number" min={10} max={150} value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="h-11" /></Field>
              </div>
            )}

            {!privateInquiry && (
              <Field id="seats" label="Number of seats" hint={soldOut ? "Waitlist requests don't hold seats." : `Up to ${maxSeats} per booking.`}>
                <Stepper value={guests} onChange={setGuests} min={1} max={maxSeats} label="Number of seats" />
              </Field>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="ev-name" label="Full name" error={show("name")}><Input id="ev-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="e.g. Ananya Sharma" className="h-11" /></Field>
              <Field id="ev-phone" label="Mobile number" error={show("phone")}><Input id="ev-phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="Mobile number" className="h-11" /></Field>
            </div>
            <Field id="ev-email" label="Email (optional)" error={show("email")}><Input id="ev-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="Email address" className="h-11" /></Field>

            {event && !soldOut && (
              <div className="grid gap-1.5">
                <Label>Payment</Label>
                <div className="grid gap-2" role="radiogroup" aria-label="Payment">
                  {[["venue", "Pay at venue", "Held until the restaurant confirms."]].map(([id, label, sub]) => {
                    const disabled = waitlist && id === "online";
                    return (
                      <Button variant="unstyled" key={id} type="button" role="radio" aria-checked={payment === id} disabled={disabled} onClick={() => setPayment(id)}
                        className={cn("rounded-xl border p-3 text-left transition-colors disabled:opacity-40", payment === id ? "border-primary bg-secondary" : "bg-card hover:border-primary/50")}>
                        <span className="block text-sm font-semibold">{label}</span><span className="block text-xs text-muted-foreground">{sub}</span>
                      </Button>
                    );
                  })}
                </div>
              </div>
            )}

            <Field id="ev-note" label="Anything we should know? (optional)"><Textarea id="ev-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} rows={3} placeholder="Dietary needs, accessibility, or a special request" /></Field>

            <div className="flex items-center justify-between rounded-xl bg-secondary px-4 py-3 text-sm">
              {event ? <><span className="text-muted-foreground">{inr(event.price)} × {guests} {guests === 1 ? "guest" : "guests"}</span><strong className="text-lg">{inr(total)}</strong></>
                : <><span className="text-muted-foreground">Private event pricing</span><strong>Custom quote</strong></>}
            </div>
            {waitlist && !soldOut && <p className="rounded-lg bg-sky-50 p-3 text-xs font-medium text-sky-800">Only {left} seat{left === 1 ? "" : "s"} left. Choose {left} or fewer, or continue and we'll add you to the waitlist.</p>}
            {serverError && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-xs font-medium text-destructive">{serverError}</p>}

            <Button type="submit" disabled={busy} className="h-12 w-full rounded-full font-semibold">
              {busy ? <><Loader2 className="size-4 animate-spin" />Saving…</> : privateInquiry ? "Send inquiry" : waitlist ? "Join waitlist" : "Request seats"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
