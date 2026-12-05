import { EVENT_CANCEL_HOURS, bookingStart, toMinutes } from "@/lib/bookingUtils";

export { baseRateFor, computeAmount, estimateFor } from "@/lib/eventPricing";

/** Helpers for custom events (a guest designs their own event, the restaurant approves it). */

export const isRequestOpen = (r) => r.status === "Pending" || r.status === "Approved";

/** "7:00 PM – 10:00 PM" -> ["7:00 PM", "10:00 PM"] */
export const splitTime = (time) => String(time || "").split(" – ");

/** Start of the event as a Date (local time). */
export const requestStart = (r) => bookingStart({ date: r.date, time: splitTime(r.time)[0] });

/** The amount the guest has to pay: the final quote once approved, the estimate before that. */
export const requestAmount = (r) => r.quote || r.estimate;

/** Can the guest cancel right now? A waiting request can always be withdrawn; an approved one until `cancelHours` before the start. */
export function requestCancelState(r, cancelHours = EVENT_CANCEL_HOURS, now = Date.now()) {
  if (!isRequestOpen(r)) return { ok: false, reason: "" };
  if (r.status === "Approved" && (requestStart(r).getTime() - now) / 36e5 < cancelHours) {
    return { ok: false, reason: `Free cancellation closes ${cancelHours}h before the start. Please call the restaurant.` };
  }
  return { ok: true, reason: "" };
}

export const requestStatusTone = (status) =>
  ({
    Pending: "bg-amber-50 text-amber-700 ring-amber-200",
    Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    Completed: "bg-slate-100 text-slate-700 ring-slate-200",
    Cancelled: "bg-slate-100 text-muted-foreground ring-slate-200",
    Declined: "bg-rose-50 text-rose-700 ring-rose-200",
  })[status] || "bg-slate-100 text-slate-600 ring-slate-200";

export const requestStatusCopy = (r) =>
  ({
    Pending: "Sent to the restaurant. The final amount appears here once it is approved.",
    Approved: "Approved! Your event is confirmed. The amount is payable at the venue.",
    Completed: "Thanks for celebrating with us!",
    Cancelled: r.cancelReason || "Cancelled.",
    Declined: r.cancelReason || "The restaurant couldn't accept this request.",
  })[r.status] || "";

/** What the calendar download (lib/ics.js) expects. */
export const requestToCalendarEntry = (r) => ({ id: r.id, kind: "event", eventTitle: r.title, date: r.date, time: splitTime(r.time)[0], guests: r.seats });

/* ---------------- time slots (every 30 minutes, 8:00 AM to 11:30 PM) ---------------- */

const pad = (n) => String(n).padStart(2, "0");
const slotLabel = (mins) => `${Math.floor(mins / 60) % 12 || 12}:${pad(mins % 60)} ${mins >= 720 ? "PM" : "AM"}`;
export const EVENT_TIME_SLOTS = Array.from({ length: 32 }, (_, i) => slotLabel(480 + i * 30));
export const START_SLOTS = EVENT_TIME_SLOTS.slice(0, -1);
export const endSlotsAfter = (start) => EVENT_TIME_SLOTS.filter((s) => toMinutes(s) > toMinutes(start));
/** "7:00 PM" + 3h -> "10:00 PM", or the last slot of the day when that would run past it. */
export const defaultEnd = (start, hours = 3) => {
  const ends = endSlotsAfter(start);
  return ends.find((s) => toMinutes(s) >= toMinutes(start) + hours * 60) || ends[ends.length - 1] || "";
};
