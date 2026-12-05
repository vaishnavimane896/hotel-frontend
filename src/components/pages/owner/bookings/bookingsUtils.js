import {
  BOOKING_KINDS,
  STATUS,
  bookingStart,
  fmtDate,
  inr,
} from "@/lib/bookingUtils";

export const TYPE_OPTIONS = [["all", "All Types"], ["table", "Tables"], ["event", "Event tickets"], ["private", "Private events"]];

export const STATUS_OPTIONS = ["All", STATUS.PENDING, STATUS.CONFIRMED, STATUS.WAITLIST, STATUS.COMPLETED, STATUS.CANCELLED, STATUS.DECLINED, STATUS.NO_SHOW].map((s) => [s, s === "All" ? "All Status" : s]);

export const DECLINE_REASONS = ["Fully booked", "Outside service hours", "Unable to host this group size", "Duplicate request"];

export const CANCEL_REASONS = ["Cancelled at guest's request", "Guest unreachable", "Event cancelled", "Restaurant closed"];

/** What the owner can do next, depending on kind + status + time. */
export function actionsFor(b) {
  const started = bookingStart(b).getTime() <= Date.now();
  const out = [];
  if (b.status === STATUS.PENDING) out.push({ to: STATUS.CONFIRMED, label: "Confirm", tone: "primary" }, { to: STATUS.DECLINED, label: "Decline", tone: "danger", reasons: DECLINE_REASONS });
  if (b.status === STATUS.WAITLIST) out.push({ to: STATUS.CONFIRMED, label: "Move to confirmed", tone: "primary" }, { to: STATUS.DECLINED, label: "Decline", tone: "danger", reasons: DECLINE_REASONS });
  if (b.status === STATUS.CONFIRMED) {
    if (started) out.push({ to: STATUS.COMPLETED, label: "Mark completed", tone: "primary" }, { to: STATUS.NO_SHOW, label: "No-show", tone: "danger" });
    out.push({ to: STATUS.CANCELLED, label: "Cancel", tone: "ghost", reasons: CANCEL_REASONS });
  }
  if (b.status === STATUS.PENDING && started) out.length = 0, out.push({ to: STATUS.DECLINED, label: "Decline", tone: "danger", reasons: DECLINE_REASONS });
  return out;
}

export const toneCls = { primary: "bg-primary text-white hover:bg-primary-600", danger: "bg-rose-50 text-rose-700 hover:bg-rose-100", ghost: "border border-border bg-card text-slate-700 hover:bg-slate-50" };

/** Last reason recorded for a booking (shown to the guest too). */
export const reasonOf = (b) => b.cancelReason || b.declineReason || [...(b.history || [])].reverse().find((h) => h.reason)?.reason || "";

export const initials = (name = "") => name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("") || "?";

export const detailsOf = (b) => (b.kind === "table" ? b.tableLabel || "Table booking" : b.eventTitle || BOOKING_KINDS[b.kind].label);

/** Plain-text copy of a booking the owner can save or print. */
export function downloadSummary(b) {
  const lines = [
    `Booking ${b.id}`, `Type: ${BOOKING_KINDS[b.kind].label}`, `Status: ${b.status}`, "",
    `Guest: ${b.name}`, `Phone: ${b.phone}`, b.email ? `Email: ${b.email}` : null, "",
    `Details: ${detailsOf(b)}`, `Date: ${fmtDate(b.date)} · ${b.time}`, `Guests: ${b.guests}`,
    b.kind === "event" ? `Amount: ${inr(b.total)}${b.paid ? " (paid)" : ""}` : null,
    b.note ? `Note: ${b.note}` : null,
  ].filter((l) => l !== null).join("\n");
  const url = URL.createObjectURL(new Blob([lines], { type: "text/plain;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = `${b.id}.txt`; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

export const dayParts = (iso = "") => { const [, m, d] = iso.split("-"); return { day: d ? String(Number(d)) : "–", month: MONTHS[Number(m) - 1] || "" }; };

export const tileTone = {
  table: "from-primary to-primary-700",
  event: "from-emerald-500 to-teal-600",
  private: "from-violet-500 to-purple-600",
};

export const accentOf = (status) => ({
  [STATUS.PENDING]: "bg-amber-400",
  [STATUS.CONFIRMED]: "bg-emerald-500",
  [STATUS.COMPLETED]: "bg-primary",
  [STATUS.WAITLIST]: "bg-violet-500",
}[status] || "bg-rose-400");

export const chip = "inline-flex items-center gap-1.5 rounded-lg bg-muted/60 px-2 py-1 text-[11px] font-semibold text-foreground/80 ring-1 ring-border/60";

export const PAGE_SIZE = 6;

/** 1 … 4 5 6 … 12 style page list. */
export function pageList(cur, total) {
  const keep = [...new Set([1, total, cur - 1, cur, cur + 1])].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  return keep.flatMap((n, i) => (i && n - keep[i - 1] > 1 ? ["gap" + n, n] : [n]));
}
