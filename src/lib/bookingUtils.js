import { TIME_SLOTS } from "@/data/public/homeData";

/**
 * Booking rules in one place (table reservations, event tickets, private-event inquiries).
 * The same rules are used by the customer dialogs, the home reservation form and the owner module,
 * so what a guest sees is always what the restaurant sees.
 */

export const BOOKING_KINDS = {
  table: { label: "Table", short: "Table" },
  event: { label: "Event tickets", short: "Event" },
  private: { label: "Private event", short: "Private" },
};

export const STATUS = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  WAITLIST: "Waitlist",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
  DECLINED: "Declined",
  NO_SHOW: "No Show",
};

/** Statuses that hold a table / event seats. Waitlist, cancelled and declined do not. */
export const HOLDING = [STATUS.PENDING, STATUS.CONFIRMED, STATUS.COMPLETED, STATUS.NO_SHOW];
export const isHolding = (b) => HOLDING.includes(b.status);
export const isOpen = (b) => [STATUS.PENDING, STATUS.CONFIRMED, STATUS.WAITLIST].includes(b.status);

export const TABLE_SLOT_MINUTES = 90; // a table is blocked for 90 minutes from the slot start
export const MIN_LEAD_MINUTES = 30; // no booking for a slot that starts in under 30 minutes
export const TABLE_CANCEL_HOURS = 2;
export const EVENT_CANCEL_HOURS = 24;
export const MAX_EVENT_SEATS_PER_BOOKING = 10;

export const SEATING_PREFERENCES = ["Any", "Main Dining", "Outdoor", "Bar", "Private Dining"];

const pad = (n) => String(n).padStart(2, "0");
export const localISO = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const addDaysISO = (days, from = new Date()) => { const d = new Date(from); d.setDate(d.getDate() + days); return localISO(d); };

export const inr = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

/** "7:30 PM" -> 1170 */
export function toMinutes(label) {
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(label || "").trim());
  if (!m) return 0;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return h * 60 + Number(m[2]);
}

/** Start of the booking as a Date (local time). */
export function bookingStart(b) {
  const mins = toMinutes(b.time);
  return new Date(`${b.date}T${pad(Math.floor(mins / 60))}:${pad(mins % 60)}:00`);
}

export function fmtDate(iso, opts = { weekday: "short", day: "numeric", month: "short", year: "numeric" }) {
  if (!iso) return "—";
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-IN", opts);
}

export const fmtStamp = (ts) =>
  new Date(ts).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true });

/* ---------------- tables ---------------- */

/** Which tables are free for a given date + slot (+ party size, + seating preference)? */
export function freeTablesFor({ tables, bookings, date, time, guests, section = "Any", ignoreId }) {
  const start = toMinutes(time);
  const today = localISO();
  const nowMins = new Date().getHours() * 60 + new Date().getMinutes();
  const taken = new Set(
    bookings
      .filter((b) => b.kind === "table" && b.id !== ignoreId && b.date === date && isHolding(b) && b.tableId)
      .filter((b) => Math.abs(toMinutes(b.time) - start) < TABLE_SLOT_MINUTES)
      .map((b) => b.tableId),
  );
  return tables
    .filter((t) => t.capacity >= guests)
    .filter((t) => section === "Any" || t.section === section)
    .filter((t) => !taken.has(t.id))
    // A table that is occupied right now can't be promised for a slot starting within the hour.
    .filter((t) => !(date === today && start - nowMins < 60 && t.status === "Occupied"))
    .sort((a, b) => a.capacity - b.capacity || String(a.number).localeCompare(String(b.number)));
}

/** All slots for a date with `past` / `free` flags. */
export function slotsFor({ tables, bookings, date, guests, section }) {
  const today = localISO();
  const nowMins = new Date().getHours() * 60 + new Date().getMinutes();
  return TIME_SLOTS.map((time) => {
    const past = !date || date < today || (date === today && toMinutes(time) < nowMins + MIN_LEAD_MINUTES);
    const free = past ? [] : freeTablesFor({ tables, bookings, date, time, guests, section });
    return { time, past, free: free.length, soldOut: !past && free.length === 0 };
  });
}

export const largestTable = (tables) => tables.reduce((m, t) => Math.max(m, t.capacity), 0);

/* ---------------- events ---------------- */

export const seatsTaken = (eventId, bookings) =>
  bookings.filter((b) => b.kind === "event" && b.eventId === eventId && isHolding(b)).reduce((s, b) => s + b.guests, 0);

export const seatsLeftFor = (event, bookings) => Math.max(0, (event.capacity ?? 0) - seatsTaken(event.id, bookings));

/* ---------------- cancelling ---------------- */

export function hoursUntil(b, now = Date.now()) {
  return (bookingStart(b).getTime() - now) / 36e5;
}

/** Customers can cancel up to a cut-off before the booking starts. Owners can always change status. */
export function customerCancelState(b, now = Date.now()) {
  if (!isOpen(b)) return { ok: false, reason: "" };
  const cutoff = b.kind === "table" ? TABLE_CANCEL_HOURS : EVENT_CANCEL_HOURS;
  if (hoursUntil(b, now) < cutoff) {
    return { ok: false, reason: `Free cancellation closes ${cutoff}h before the start — please call the restaurant.` };
  }
  return { ok: true, reason: "" };
}

export const statusTone = (status) =>
  ({
    Pending: "bg-amber-50 text-amber-700 ring-amber-200",
    Confirmed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    Waitlist: "bg-sky-50 text-sky-700 ring-sky-200",
    Completed: "bg-slate-100 text-slate-700 ring-slate-200",
    Cancelled: "bg-slate-100 text-muted-foreground ring-slate-200",
    Declined: "bg-rose-50 text-rose-700 ring-rose-200",
    "No Show": "bg-rose-50 text-rose-700 ring-rose-200",
  })[status] || "bg-slate-100 text-slate-600 ring-slate-200";

export const customerStatusCopy = (b) =>
  ({
    Pending: b.kind === "event" ? "Seats held — waiting for the restaurant to confirm." : "Waiting for the restaurant to confirm.",
    Confirmed: "Confirmed. See you there!",
    Waitlist: "You're on the waitlist. We'll confirm if seats open up.",
    Completed: "Thanks for visiting!",
    Cancelled: b.cancelReason || "Cancelled.",
    Declined: b.cancelReason || "The restaurant couldn't accept this request.",
    "No Show": "Marked as a no-show.",
  })[b.status] || "";
