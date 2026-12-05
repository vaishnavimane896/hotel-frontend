import { useState } from "react";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";
import SmartImage from "@/components/common/SmartImage";
import { useImagePicker } from "@/components/common/useImagePicker";
import { EVENT_CATEGORIES, EVENT_COVERS, EVENT_FEATURE_OPTIONS, EVENT_TIME_OPTIONS } from "@/data/public/eventsData";
import { MAX_EVENT_SEATS_PER_BOOKING, localISO, toMinutes } from "@/lib/bookingUtils";
import { cn } from "@/lib/utils";

const splitTime = (time) => {
  const [start, end] = String(time || "").split(" – ");
  return { start: start || "7:00 PM", end: end || "10:00 PM" };
};

const blank = () => ({
  title: "", cat: EVENT_CATEGORIES[0], date: "", start: "7:00 PM", end: "10:00 PM", price: "", capacity: "40",
  desc: "", features: [], image: EVENT_COVERS[0].src, published: true,
});

function Field({ id, label, error, hint, children }) {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor={id} className="text-xs font-bold">{label}</Label>
      {children}
      {hint && !error && <p className="text-[11px] text-muted-foreground">{hint}</p>}
      {error && <p role="alert" className="text-[11px] font-semibold text-destructive">{error}</p>}
    </div>
  );
}

const fromEvent = (event) => {
  if (!event) return blank();
  const { start, end } = splitTime(event.time);
  return { ...blank(), ...event, start, end, price: String(event.price ?? ""), capacity: String(event.capacity ?? ""), features: event.features || [], cat: event.cat || EVENT_CATEGORIES[0] };
};

function EventForm({ event, seatsTaken, onSave, onCancel, saving, serverError }) {
  const [f, setF] = useState(() => fromEvent(event));
  const [tried, setTried] = useState(false);
  const set = (k, v) => setF((cur) => ({ ...cur, [k]: v }));

  const photo = useImagePicker({
    onApply: (dataUrl) => set("image", dataUrl),
    title: "Edit event photo",
    description: "Drag to reposition, zoom or rotate, then apply.",
    applyLabel: "Use photo",
  });

  const today = localISO();
  const price = Number(f.price);
  const capacity = Number(f.capacity);
  const errors = {
    title: f.title.trim().length < 3 ? "Give the event a name (at least 3 characters)." : "",
    date: !f.date ? "Pick the event date." : !event && f.date < today ? "The date can't be in the past." : "",
    end: toMinutes(f.end) <= toMinutes(f.start) ? "End time must be after the start time." : "",
    price: f.price === "" || !Number.isFinite(price) || price < 0 ? "Enter the price per person (0 for a free event)." : "",
    capacity: !Number.isInteger(capacity) || capacity < 1 ? "Enter the total number of seats."
      : capacity > 1000 ? "Maximum 1000 seats."
      : capacity < seatsTaken ? `${seatsTaken} seat${seatsTaken === 1 ? " is" : "s are"} already booked — capacity can't go below that.` : "",
    desc: f.desc.trim().length < 10 ? "Add a short description (at least 10 characters)." : "",
  };
  const show = (k) => (tried ? errors[k] : "");

  const toggleFeature = (feature) =>
    set("features", f.features.some((x) => x.label === feature.label) ? f.features.filter((x) => x.label !== feature.label) : [...f.features, feature]);

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean) || saving) return;
    onSave({
      title: f.title.trim(), cat: f.cat, tag: f.cat, date: f.date, time: `${f.start} – ${f.end}`,
      desc: f.desc.trim(), features: f.features, price, capacity, image: f.image, published: f.published,
    });
  };

  return (
    <form onSubmit={submit} className="grid gap-5" noValidate>
      <Field id="ev-title" label="Event name" error={show("title")}>
        <Input id="ev-title" value={f.title} maxLength={80} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Acoustic Night with live music" className="h-10 rounded-xl" />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="ev-cat" label="Category">
          <SelectField id="ev-cat" value={f.cat} onChange={(e) => set("cat", e.target.value)} className="h-10 rounded-xl">
            {EVENT_CATEGORIES.map((c) => <SelectFieldOption key={c}>{c}</SelectFieldOption>)}
          </SelectField>
        </Field>
        <Field id="ev-date" label="Date" error={show("date")}>
          <Input id="ev-date" type="date" min={event ? undefined : today} value={f.date} onChange={(e) => set("date", e.target.value)} className="h-10 rounded-xl" />
        </Field>
        <Field id="ev-start" label="Starts">
          <SelectField id="ev-start" value={f.start} onChange={(e) => set("start", e.target.value)} className="h-10 rounded-xl">
            {EVENT_TIME_OPTIONS.map((t) => <SelectFieldOption key={t}>{t}</SelectFieldOption>)}
          </SelectField>
        </Field>
        <Field id="ev-end" label="Ends" error={show("end")}>
          <SelectField id="ev-end" value={f.end} onChange={(e) => set("end", e.target.value)} className="h-10 rounded-xl">
            {EVENT_TIME_OPTIONS.map((t) => <SelectFieldOption key={t}>{t}</SelectFieldOption>)}
          </SelectField>
        </Field>
        <Field id="ev-price" label="Price per person (₹)" error={show("price")}>
          <Input id="ev-price" type="number" inputMode="numeric" min="0" step="1" value={f.price} onChange={(e) => set("price", e.target.value)} placeholder="999" className="h-10 rounded-xl" />
        </Field>
        <Field id="ev-cap" label="Total seats" error={show("capacity")} hint={`Guests can book up to ${MAX_EVENT_SEATS_PER_BOOKING} seats at a time.`}>
          <Input id="ev-cap" type="number" inputMode="numeric" min="1" step="1" value={f.capacity} onChange={(e) => set("capacity", e.target.value)} className="h-10 rounded-xl" />
        </Field>
      </div>

      <Field id="ev-desc" label="Description" error={show("desc")}>
        <Textarea id="ev-desc" value={f.desc} maxLength={400} onChange={(e) => set("desc", e.target.value)} placeholder="What will guests experience?" className="min-h-24 rounded-xl" />
      </Field>

      <div className="grid gap-2">
        <Label className="text-xs font-bold">What to expect</Label>
        <div className="flex flex-wrap gap-2">
          {EVENT_FEATURE_OPTIONS.map((opt) => {
            const on = f.features.some((x) => x.label === opt.label);
            return (
              <Button variant="unstyled" key={opt.label} type="button" aria-pressed={on} onClick={() => toggleFeature(opt)}
                className={cn("rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors", on ? "border-primary bg-primary/10 text-primary" : "bg-card text-muted-foreground hover:border-primary/40")}>{opt.label}</Button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-2">
        <Label className="text-xs font-bold">Cover photo</Label>
        <div className="flex flex-wrap items-center gap-3">
          <SmartImage src={f.image} alt="Selected cover" className="h-20 w-32 rounded-xl border" />
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={photo.pick} className="rounded-lg"><ImagePlus className="size-4" />Upload photo</Button>
            {f.image && <Button type="button" variant="ghost" size="sm" onClick={() => set("image", "")} className="rounded-lg text-muted-foreground"><Trash2 className="size-4" />Remove</Button>}
          </div>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Ready-made covers">
          {EVENT_COVERS.map((c) => (
            <Button variant="unstyled" key={c.src} type="button" onClick={() => set("image", c.src)} aria-pressed={f.image === c.src} title={c.label}
              className={cn("overflow-hidden rounded-lg border-2 transition", f.image === c.src ? "border-primary" : "border-transparent opacity-80 hover:opacity-100")}>
              <SmartImage src={c.src} alt={c.label} className="h-12 w-20" />
            </Button>
          ))}
        </div>
        {photo.error && <p role="alert" className="text-[11px] font-semibold text-destructive">{photo.error}</p>}
        {photo.input}
        {photo.dialog}
      </div>

      <div className="flex items-center justify-between gap-4 rounded-xl border bg-secondary/40 p-3.5">
        <div>
          <p className="text-sm font-bold">{f.published ? "Published" : "Draft"}</p>
          <p className="text-xs text-muted-foreground">{f.published ? "Visible on the website and open for booking." : "Only you can see this event until you publish it."}</p>
        </div>
        <Switch checked={f.published} onCheckedChange={(v) => set("published", v)} aria-label="Publish event" />
      </div>

      {serverError && <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{serverError}</p>}

      <DialogFooter className="gap-2 sm:gap-2">
        <Button type="button" variant="outline" onClick={onCancel} className="rounded-xl">Cancel</Button>
        <Button type="submit" disabled={saving} className="rounded-xl bg-primary px-6 font-bold text-white hover:bg-primary-600">
          {saving && <Loader2 className="size-4 animate-spin" />}{event ? "Save changes" : f.published ? "Publish event" : "Save draft"}
        </Button>
      </DialogFooter>
    </form>
  );
}

/**
 * Create / edit an event.
 *  - `event`      the event being edited (null = new)
 *  - `seatsTaken` seats already booked for it: capacity can't go below that
 *  - `onSave(eventFields)` receives the saved shape (see data/public/eventsData.js)
 * The form is mounted fresh every time the dialog opens, so it always starts from the right event.
 */
export default function EventFormModal({ open, onOpenChange, event = null, seatsTaken = 0, onSave, saving = false, serverError = "" }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle className="text-lg font-bold">{event ? "Edit event" : "Create event"}</DialogTitle>
          <DialogDescription>Published events show up on your website and in customers&apos; dashboards, ready to book.</DialogDescription>
        </DialogHeader>
        <EventForm event={event} seatsTaken={seatsTaken} onSave={onSave} saving={saving} serverError={serverError} onCancel={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  );
}
