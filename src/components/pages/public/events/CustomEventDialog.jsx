import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Loader2, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import PriceBreakdown from "@/components/common/PriceBreakdown";
import RequestStatusBadge from "@/components/common/RequestStatusBadge";
import usePrefill from "@/hooks/public/usePrefill";
import { requestErrorText, useCreateEventRequest, useEventRequestOptions } from "@/api/eventRequestsApi";
import { addDaysISO, fmtDate, inr } from "@/lib/bookingUtils";
import { START_SLOTS, defaultEnd, endSlotsAfter, estimateFor } from "@/lib/eventRequestUtils";
import { USER_PATHS } from "@/routes/paths";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[6-9]\d{9}$/;
const DASH = "\u2013"; // the server reads a time range as "7:00 PM – 10:00 PM"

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

function Success({ request, onClose }) {
  const navigate = useNavigate();
  return (
    <div className="grid gap-4">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
        <CheckCircle2 className="size-8 text-emerald-600" />
        <p className="mt-2 font-bold">{request.title}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Reference <strong className="text-foreground">{request.id}</strong> · {request.eventType} · {fmtDate(request.date, { day: "numeric", month: "short", year: "numeric" })} · {request.time} · {request.seats} seats
        </p>
        <div className="mt-2 flex items-center gap-2 text-sm"><span className="text-muted-foreground">Status</span><RequestStatusBadge status={request.status} /></div>
      </div>
      <PriceBreakdown amount={request.estimate} totalLabel="Estimated total" />
      <p className="text-xs text-muted-foreground">This is an estimate. The restaurant reviews your request and confirms the final amount when it approves your event.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        <Button onClick={() => { onClose(); navigate(USER_PATHS.events); }} className="h-11 rounded-full font-semibold">Track my requests</Button>
        <Button variant="outline" onClick={onClose} className="h-11 rounded-full">Done</Button>
      </div>
    </div>
  );
}

/**
 * "Create your own event": the guest picks the event type, category, title, date, time and number of seats.
 * The restaurant approves it from the dashboard and the amount is worked out from the same price list shown here.
 */
export default function CustomEventDialog({ open, onOpenChange }) {
  const prefill = usePrefill();
  const optionsQuery = useEventRequestOptions({ scope: "guest" });
  const options = optionsQuery.data;
  const create = useCreateEventRequest();

  const [eventType, setEventType] = useState("");
  const [category, setCategory] = useState("Standard");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [start, setStart] = useState("7:00 PM");
  const [end, setEnd] = useState("10:00 PM");
  const [seats, setSeats] = useState("30");
  const [name, setName] = useState(prefill.name);
  const [phone, setPhone] = useState(prefill.phone);
  const [email, setEmail] = useState(prefill.email);
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  const [serverError, setServerError] = useState("");
  const [serverFields, setServerFields] = useState({});
  const [done, setDone] = useState(null);

  const types = options?.types ?? [];
  const typeValue = eventType || types[0]?.value || ""; // the first type until the guest picks one
  const minSeats = options?.seats?.min ?? 10;
  const maxSeats = options?.seats?.max ?? 500;
  const minDate = addDaysISO(options?.minLeadDays ?? 1);
  const seatsNumber = Number(seats);
  const estimate = useMemo(() => estimateFor(options, { eventType: typeValue, category, seats: seatsNumber }), [options, typeValue, category, seatsNumber]);

  const errors = {
    title: title.trim().length < 3 ? "Give your event a title (at least 3 characters)." : "",
    date: !date ? "Pick the event date." : date < minDate ? "Pick a date from tomorrow onwards." : "",
    time: !end ? "Pick an end time." : "",
    seats: !Number.isInteger(seatsNumber) || seatsNumber < minSeats || seatsNumber > maxSeats ? `Enter between ${minSeats} and ${maxSeats} seats.` : "",
    name: name.trim().length < 2 ? "Please enter your name." : "",
    phone: !PHONE_RE.test(phone.replace(/\D/g, "").slice(-10)) ? "Enter a valid 10-digit mobile number." : "",
    email: email.trim() && !EMAIL_RE.test(email.trim()) ? "Enter a valid email address." : "",
  };
  const show = (k) => (tried ? errors[k] : "") || serverFields[k] || "";

  const clearServer = () => { setServerError(""); setServerFields({}); };
  const changeStart = (value) => {
    setStart(value);
    if (!endSlotsAfter(value).includes(end)) setEnd(defaultEnd(value)); // keep the end after the start
    clearServer();
  };

  const submit = async (e) => {
    e.preventDefault();
    setTried(true); clearServer();
    if (Object.values(errors).some(Boolean) || !estimate || create.isPending) return;
    try {
      const request = await create.mutateAsync({
        eventType: typeValue, category, title: title.trim(), date, time: `${start} ${DASH} ${end}`, seats: seatsNumber,
        name: name.trim(), phone: phone.trim(), email: email.trim(), note: note.trim(),
      });
      setDone(request);
    } catch (err) {
      setServerError(requestErrorText(err));
      const fields = err?.response?.data?.errors;
      if (fields && typeof fields === "object") setServerFields(fields);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle className="flex items-center gap-2 text-2xl font-extrabold tracking-tight"><PartyPopper className="size-6 text-primary" />{done ? "Request sent" : "Create your event"}</DialogTitle>
          <DialogDescription>
            {done ? "Your event is waiting for the restaurant's approval." : "Tell us about your celebration. The restaurant reviews it and the amount is worked out from your choices."}
          </DialogDescription>
        </DialogHeader>

        {done ? (
          <Success request={done} onClose={() => onOpenChange(false)} />
        ) : optionsQuery.isLoading ? (
          <div className="grid gap-3" role="status" aria-label="Loading"><Skeleton className="h-11 w-full" /><Skeleton className="h-11 w-full" /><Skeleton className="h-40 w-full" /></div>
        ) : optionsQuery.isError || !options ? (
          <div className="grid gap-3 rounded-xl bg-destructive/10 p-4 text-sm text-destructive" role="alert">
            <p>{requestErrorText(optionsQuery.error)}</p>
            <Button type="button" variant="outline" onClick={() => optionsQuery.refetch()} className="w-fit rounded-full">Try again</Button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="ce-type" label="Event type">
                <SelectField id="ce-type" value={typeValue} onChange={(e) => { setEventType(e.target.value); clearServer(); }} className="h-11 w-full">
                  {types.map((t) => <SelectFieldOption key={t.value} value={t.value}>{t.value}</SelectFieldOption>)}
                </SelectField>
              </Field>
              <Field id="ce-title" label="Event title" error={show("title")}>
                <Input id="ce-title" value={title} onChange={(e) => { setTitle(e.target.value); clearServer(); }} maxLength={80} placeholder="e.g. Riya's 25th Birthday" className="h-11" />
              </Field>
            </div>

            <div className="grid gap-1.5">
              <Label id="ce-cat-label">Category</Label>
              <div className="grid gap-2 sm:grid-cols-3" role="radiogroup" aria-labelledby="ce-cat-label">
                {options.categories.map((c) => (
                  <Button variant="unstyled" key={c.value} type="button" role="radio" aria-checked={category === c.value} onClick={() => { setCategory(c.value); clearServer(); }}
                    className={cn("h-auto flex-col items-start justify-start whitespace-normal rounded-xl border p-3 text-left transition-colors", category === c.value ? "border-primary bg-secondary" : "bg-card hover:border-primary/50")}>
                    <span className="flex w-full items-center justify-between gap-2 text-sm font-semibold">{c.value}<span className="text-[11px] font-bold text-primary">{c.addon > 0 ? `+${inr(c.addon)} / person` : "Base price"}</span></span>
                    <span className="mt-1 block text-xs font-normal text-muted-foreground">{c.blurb}</span>
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="ce-date" label="Date" error={show("date")} hint="Pick a date from tomorrow onwards.">
                <DatePicker id="ce-date" value={date} onChange={(v) => { setDate(v); clearServer(); }} min={minDate} placeholder="Pick a date" className="h-11" />
              </Field>
              <Field id="ce-seats" label="Total seats" error={show("seats")} hint={`${minSeats} to ${maxSeats} guests.`}>
                <Input id="ce-seats" type="number" inputMode="numeric" min={minSeats} max={maxSeats} value={seats} onChange={(e) => { setSeats(e.target.value); clearServer(); }} className="h-11" />
              </Field>
              <Field id="ce-start" label="Starts">
                <SelectField id="ce-start" value={start} onChange={(e) => changeStart(e.target.value)} className="h-11 w-full">
                  {START_SLOTS.map((t) => <SelectFieldOption key={t}>{t}</SelectFieldOption>)}
                </SelectField>
              </Field>
              <Field id="ce-end" label="Ends" error={show("time")}>
                <SelectField id="ce-end" value={end} onChange={(e) => { setEnd(e.target.value); clearServer(); }} className="h-11 w-full">
                  {endSlotsAfter(start).map((t) => <SelectFieldOption key={t}>{t}</SelectFieldOption>)}
                </SelectField>
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="ce-name" label="Your name" error={show("name")}><Input id="ce-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="e.g. Ananya Sharma" className="h-11" /></Field>
              <Field id="ce-phone" label="Mobile number" error={show("phone")}><Input id="ce-phone" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="Mobile number" className="h-11" /></Field>
            </div>
            <Field id="ce-email" label="Email (optional)" error={show("email")}><Input id="ce-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="Email address" className="h-11" /></Field>
            <Field id="ce-note" label="Anything we should know? (optional)">
              <Textarea id="ce-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} rows={3} placeholder="Theme, cake, décor ideas, dietary needs…" />
            </Field>

            {estimate ? <PriceBreakdown amount={estimate} totalLabel="Estimated total" /> : <p className="rounded-xl bg-secondary px-4 py-3 text-sm text-muted-foreground">Enter the number of seats to see your estimate.</p>}
            <p className="-mt-2 text-xs text-muted-foreground">Estimate only. The restaurant confirms the final amount when it approves your event, payable at the venue.</p>

            {serverError && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-xs font-medium text-destructive">{serverError}</p>}
            <Button type="submit" disabled={create.isPending} className="h-12 w-full rounded-full font-semibold">
              {create.isPending ? <><Loader2 className="size-4 animate-spin" />Sending…</> : "Send for approval"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
