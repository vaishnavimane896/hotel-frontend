import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarCheck, CalendarPlus, CheckCircle2, Info, Loader2, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { motion } from "motion/react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import CtaButton from "@/components/common/CtaButton";
import { usePublicUi } from "@/context/public/publicUiStore";
import { usePublicCart } from "@/hooks/public/usePublicCart";
import usePrefill from "@/hooks/public/usePrefill";
import { useBookings } from "@/hooks/useBookings";
import { usePersistentCollection } from "@/lib/usePersistentCollection";
import { OCCASIONS } from "@/data/public/homeData";
import { PUBLIC_EVENTS, PUBLIC_MENU } from "@/data/public/publicNav";
import { useBusiness } from "@/hooks/public/useBusiness";
import { SEATING_PREFERENCES, addDaysISO, customerStatusCopy, fmtDate, inr, localISO, slotsFor, toMinutes } from "@/lib/bookingUtils";
import { downloadBookingIcs } from "@/lib/ics";
import { Chip, Field, StatusPill } from "./bookingUi";
import { fieldCls } from "./bookingConst";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Success({ booking, onClose }) {
  const navigate = useNavigate();
  const { openPanel } = usePublicUi();
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="space-y-5 p-6 sm:p-8">
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 className="h-9 w-9" /></span>
        <DialogTitle className="text-2xl font-extrabold text-foreground">Table request sent</DialogTitle>
        <DialogDescription className="max-w-sm text-sm text-muted-foreground">{customerStatusCopy(booking)} You can track or cancel it anytime from <strong>My bookings</strong>.</DialogDescription>
      </div>
      <dl className="grid grid-cols-2 gap-2">
        {[["Reference", booking.id], ["Status", <StatusPill key="s" status={booking.status} />], ["When", `${fmtDate(booking.date, { day: "numeric", month: "short" })} · ${booking.time}`], ["Guests", booking.guests], ["Table", booking.tableLabel], ["Pre-order", booking.preorder ? inr(booking.preorderTotal) : "None"]].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-primary-100 bg-primary-50/60 p-3">
            <dt className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{k}</dt>
            <dd className="mt-0.5 text-sm font-extrabold text-foreground">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-2 sm:grid-cols-2">
        <CtaButton size="lg" onClick={() => openPanel("bookings")}><CalendarCheck className="h-4 w-4" /> My bookings</CtaButton>
        <CtaButton size="lg" variant="outline" onClick={() => downloadBookingIcs(booking)}><CalendarPlus className="h-4 w-4" /> Add to calendar</CtaButton>
        {!booking.preorder && <CtaButton size="lg" variant="soft" className="sm:col-span-2" onClick={() => { onClose(); navigate(PUBLIC_MENU); }}><UtensilsCrossed className="h-4 w-4" /> Browse menu & pre-order</CtaButton>}
        <CtaButton size="lg" variant="dark" className="sm:col-span-2" onClick={onClose}>Done</CtaButton>
      </div>
    </motion.div>
  );
}

function BookingForm({ onClose }) {
  const navigate = useNavigate();
  const { panelData } = usePublicUi();
  const { items: cartItems, subtotal, count, clear } = usePublicCart();
  const { bookings, tables, maxPartySize, createBooking } = useBookings();
  const [profile, setProfile] = usePersistentCollection("user-profile", {});
  const prefill = usePrefill();
  const biz = useBusiness();

  const sections = useMemo(() => ["Any", ...SEATING_PREFERENCES.filter((s) => s !== "Any" && tables.some((t) => t.section === s))], [tables]);

  const [date, setDate] = useState(panelData?.date || localISO());
  const [guests, setGuests] = useState(Math.min(Number(panelData?.guests) || 2, maxPartySize));
  const [section, setSection] = useState("Any");
  const [time, setTime] = useState(panelData?.time || "");
  const [occasion, setOccasion] = useState(panelData?.occasion || "None");
  const [name, setName] = useState(panelData?.name || prefill.name);
  const [phone, setPhone] = useState(panelData?.phone || prefill.phone);
  const [email, setEmail] = useState(prefill.email);
  const [note, setNote] = useState("");
  const [preorder, setPreorder] = useState(cartItems.length > 0);
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState("");
  const [done, setDone] = useState(null);

  const slots = useMemo(() => slotsFor({ tables, bookings, date, guests, section }), [tables, bookings, date, guests, section]);
  const chosen = slots.find((s) => s.time === time);
  const timeOk = !!chosen && !chosen.past && !chosen.soldOut;
  const anyFree = slots.some((s) => !s.past && !s.soldOut);

  const errors = {
    date: !date ? "Pick a date" : date < localISO() ? "Date can't be in the past" : "",
    time: timeOk ? "" : "Choose an available time",
    name: name.trim().length < 2 ? "Please enter your name" : "",
    phone: phone.replace(/\D/g, "").length < 10 ? "Enter a valid 10-digit mobile number" : "",
    email: email.trim() && !EMAIL_RE.test(email.trim()) ? "Enter a valid email" : "",
  };
  const show = (k) => tried && errors[k];

  const submit = (e) => {
    e.preventDefault();
    setTried(true); setServerError("");
    if (Object.values(errors).some(Boolean) || busy) return;
    setBusy(true);
    setTimeout(() => {
      const useCart = preorder && cartItems.length > 0;
      const res = createBooking({
        kind: "table", name, phone, email, guests, date, time, section, occasion, note,
        preorder: useCart ? cartItems.map((l) => ({ id: l.id, name: l.name, qty: l.qty, price: Number(l.price), note: l.note })) : undefined,
      });
      setBusy(false);
      if (!res.ok) { setServerError(res.error); setTime(""); return; }
      setProfile({ ...profile, name: name.trim(), phone: phone.trim(), email: email.trim() });
      if (useCart) clear();
      setDone(res.booking);
    }, 500);
  };

  if (done) return <Success booking={done} onClose={onClose} />;

  const lunch = slots.filter((s) => toMinutes(s.time) < 17 * 60);
  const dinner = slots.filter((s) => toMinutes(s.time) >= 17 * 60);
  const group = (label, list) => list.length > 0 && (
    <div>
      <p className="mb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">{label}</p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {list.map((s) => (
          <Chip key={s.time} active={time === s.time} disabled={s.past || s.soldOut} onClick={() => { setTime(s.time); setServerError(""); }} className="flex flex-col items-center px-1 py-2">
            <span>{s.time}</span>
            <span className={`text-[9px] font-semibold ${s.past || s.soldOut ? "" : s.free <= 2 ? "text-rose-500" : "text-emerald-600"}`}>{s.past ? "Passed" : s.soldOut ? "Full" : s.free <= 2 ? `${s.free} left` : "Available"}</span>
          </Chip>
        ))}
      </div>
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="max-h-[92vh] overflow-y-auto">
      <div className="space-y-5 p-5 sm:p-7">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#1a40e6]">{biz.name}</p>
          <DialogTitle className="mt-1 text-2xl font-extrabold tracking-tight text-foreground">Book a table</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">Pick a date, party size and an available time. We assign the best-fitting table.</DialogDescription>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Date" htmlFor="tb-date" error={show("date")}>
            <Input id="tb-date" type="date" value={date} min={localISO()} max={addDaysISO(60)} onChange={(e) => { setDate(e.target.value); setTime(""); }} className={fieldCls} />
          </Field>
          <Field label="Occasion (optional)" htmlFor="tb-occasion">
            <SelectField id="tb-occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)} className="h-11 rounded-xl border-border bg-card pl-3 pr-9 text-sm focus-visible:border-primary-400 focus-visible:ring-2 focus-visible:ring-primary-100">
              {OCCASIONS.map((o) => <SelectFieldOption key={o}>{o}</SelectFieldOption>)}
            </SelectField>
          </Field>
        </div>

        <Field label="Guests" hint={`Our biggest table seats ${maxPartySize}.`}>
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: maxPartySize }, (_, i) => i + 1).map((n) => <Chip key={n} active={guests === n} onClick={() => { setGuests(n); setTime(""); }} className="h-9 w-9 px-0">{n}</Chip>)}
          </div>
          <Button type="button" variant="link" onClick={() => { onClose(); navigate(PUBLIC_EVENTS); }} className="mt-1.5 h-auto p-0 text-[11px] font-bold text-[#1330bf]">Group of {maxPartySize + 1}+? Plan a private event →</Button>
        </Field>

        <Field label="Seating preference">
          <div className="flex flex-wrap gap-2">{sections.map((s) => <Chip key={s} active={section === s} onClick={() => { setSection(s); setTime(""); }}>{s}</Chip>)}</div>
        </Field>

        <Field label="Time" error={show("time")}>
          <div className="space-y-3">
            {group("Lunch", lunch)}
            {group("Dinner", dinner)}
            {!anyFree && <p className="rounded-xl bg-amber-50 p-3 text-xs font-semibold text-amber-800">No tables free for {guests} {guests === 1 ? "guest" : "guests"} on this date{section !== "Any" ? ` in ${section}` : ""}. Try another date{section !== "Any" ? " or seating area" : ""}, {biz.phone ? `or call ${biz.phone}` : ""}.</p>}
          </div>
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Your name" htmlFor="tb-name" error={show("name")}><Input id="tb-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Full name" className={fieldCls} /></Field>
          <Field label="Mobile number" htmlFor="tb-phone" error={show("phone")}><Input id="tb-phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="Mobile number" className={fieldCls} /></Field>
        </div>
        <Field label="Email (optional)" htmlFor="tb-email" error={show("email")}><Input id="tb-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="Email address" className={fieldCls} /></Field>
        <Field label="Special request (optional)" htmlFor="tb-note"><Textarea id="tb-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={200} placeholder="Allergies, high chair, quiet corner…" className="min-h-16 rounded-xl border-border text-sm" /></Field>

        {cartItems.length > 0 && (
          <Label className="cursor-pointer items-start gap-3 rounded-2xl border border-primary-200 bg-primary-50/60 p-3.5 leading-normal font-normal">
            <Checkbox checked={preorder} onCheckedChange={(v) => setPreorder(!!v)} className="mt-0.5 data-checked:border-primary data-checked:bg-primary" />
            <span className="text-xs text-slate-700">
              <span className="flex items-center gap-1.5 font-extrabold text-foreground"><ShoppingBag className="h-3.5 w-3.5 text-primary" /> Pre-order my cart ({count} item{count > 1 ? "s" : ""} · {inr(subtotal)})</span>
              <span className="mt-0.5 block text-muted-foreground">Dishes are noted on your booking so the kitchen can start when you arrive. Paid at the table.</span>
            </span>
          </Label>
        )}

        {serverError && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-xs font-semibold text-rose-700">{serverError}</p>}
        <p className="flex items-start gap-2 text-[11px] leading-relaxed text-muted-foreground"><Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> The restaurant confirms each request from its dashboard. Demo build: the booking is stored in this browser and no SMS or email is sent.</p>
        <CtaButton type="submit" size="lg" className="w-full" disabled={busy || !anyFree}>
          {busy ? <><Loader2 className="h-4 w-4 animate-spin" /> Checking availability…</> : <><CalendarCheck className="h-4 w-4" /> Request table{chosen && timeOk ? ` · ${chosen.time}` : ""}</>}
        </CtaButton>
      </div>
    </form>
  );
}

/** Table reservation modal — opens from navbar, menu page, home, services, about… via openPanel("table-booking"). */
export default function TableBookingDialog() {
  const { panel, closePanel } = usePublicUi();
  return (
    <Dialog open={panel === "table-booking"} onOpenChange={(o) => !o && closePanel()}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-2xl gap-0 overflow-hidden rounded-3xl border-border bg-[#fffdf9] p-0 shadow-2xl sm:max-w-2xl">
        <BookingForm onClose={closePanel} />
      </DialogContent>
    </Dialog>
  );
}
