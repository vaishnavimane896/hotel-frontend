/** Date-range filter shared by the owner Events and Bookings pages. Dates are "YYYY-MM-DD" strings. */
export const PERIODS = [
  ["all", "All time"],
  ["today", "Today"],
  ["week", "This week"],
  ["month", "This month"],
  ["next30", "Next 30 days"],
];

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function inPeriod(date, period, now = new Date()) {
  if (period === "all" || !date) return true;
  const today = iso(now);
  if (period === "today") return date === today;
  if (period === "month") return date.slice(0, 7) === today.slice(0, 7);
  if (period === "week") {
    const start = new Date(now); start.setDate(now.getDate() - ((now.getDay() + 6) % 7)); // Monday
    const end = new Date(start); end.setDate(start.getDate() + 6);
    return date >= iso(start) && date <= iso(end);
  }
  if (period === "next30") {
    const end = new Date(now); end.setDate(now.getDate() + 30);
    return date >= today && date <= iso(end);
  }
  return true;
}
