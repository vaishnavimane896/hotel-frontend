import { useMemo } from "react";
import { getDateParts } from "@/data/public/eventsData";
import { useOwnerEvents, usePublicEvents } from "@/api/eventsApi";
import { localISO, toMinutes } from "@/lib/bookingUtils";
import { useEventSeats } from "@/hooks/useBookings";

/** End of an event as a Date, from its date and "7:00 PM – 11:00 PM" time range. */
export function eventEnd(event) {
  const endLabel = event.time.split(" – ")[1] || event.time.split(" – ")[0];
  const mins = toMinutes(endLabel);
  const d = new Date(`${event.date}T00:00:00`);
  d.setMinutes(mins);
  return d;
}

/** Whole days from today to the event date (0 = today). */
export const daysUntil = (event, now = new Date()) =>
  Math.round((new Date(`${event.date}T00:00:00`) - new Date(`${localISO(now)}T00:00:00`)) / 864e5);

export function whenLabel(event, now = new Date()) {
  const n = daysUntil(event, now);
  if (n === 0) return "Today";
  if (n === 1) return "Tomorrow";
  if (n > 1 && n < 14) return `In ${n} days`;
  return null;
}

/**
 * Events enriched with everything the UI needs:
 * dateParts, seats left, state (open | few | soldout | ended) and whether it is over.
 * Seat counts come from the shared "bookings" collection, so admin changes show up here.
 */
const EMPTY = [];

export default function useEvents({ includeDrafts = false } = {}) {
  const seatsLeft = useEventSeats();
  const pub = usePublicEvents({ enabled: !includeDrafts });
  const owner = useOwnerEvents({ enabled: includeDrafts });
  const catalog = (includeDrafts ? owner.data : pub.data) ?? EMPTY;
  return useMemo(() => {
    const now = new Date();
    return catalog.filter((e) => includeDrafts || e.published !== false).map((e) => {
      const left = seatsLeft(e);
      const ended = eventEnd(e) < now;
      const state = ended ? "ended" : left === 0 ? "soldout" : left <= 10 ? "few" : "open";
      return { ...e, features: e.features || [], parts: getDateParts(e.date), left, ended, state, when: whenLabel(e, now) };
    }).sort((a, b) => a.date.localeCompare(b.date));
  }, [seatsLeft, catalog, includeDrafts]);
}

export const reserveLabel = (event) => (event.ended ? "Ended" : event.state === "soldout" ? "Join waitlist" : "Reserve seats");
