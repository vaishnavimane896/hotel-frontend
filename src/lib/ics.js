import { bookingStart, TABLE_SLOT_MINUTES } from "@/lib/bookingUtils";
import { BUSINESS } from "@/data/public/publicNav";

const stamp = (d) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}T${String(d.getHours()).padStart(2, "0")}${String(d.getMinutes()).padStart(2, "0")}00`;
const esc = (s) => String(s).replace(/[,;]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");

/** Downloads a one-event .ics so the guest can add the booking to their calendar. */
export function downloadBookingIcs(b) {
  const start = bookingStart(b);
  const end = new Date(start.getTime() + (b.kind === "table" ? TABLE_SLOT_MINUTES : 180) * 60000);
  const title = b.kind === "table" ? `Table for ${b.guests} at ${BUSINESS.name}` : `${b.eventTitle} — ${BUSINESS.name}`;
  const body = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//DineFlow//Booking//EN", "BEGIN:VEVENT",
    `UID:${b.id}@dineflow`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(title)}`, `LOCATION:${esc(BUSINESS.address)}`, `DESCRIPTION:${esc(`Booking ${b.id} · ${b.guests} guests`)}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([body], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = `${b.id}.ics`; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
