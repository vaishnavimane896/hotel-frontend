/**
 * Events live on the server (Dashboard → Events creates them; the website reads them through api/eventsApi.js).
 * Shape: { id, title, cat, tag, date: "YYYY-MM-DD", time: "7:00 PM – 11:00 PM", desc, features: [{ icon, label }],
 *          price, capacity, image, published }.
 */

export const EVENT_CATEGORIES = ["Live Music", "Food Festival", "Chef's Table", "Festival Dinner", "Workshop", "Special Night"];

/** "What to expect" chips the owner can tick. `icon` is a key of EVENT_ICONS (components/pages/public/events/eventsIcons.js). */
export const EVENT_FEATURE_OPTIONS = [
  { icon: "Music", label: "Live music" },
  { icon: "Wine", label: "Wine pairing" },
  { icon: "ChefHat", label: "Chef-led" },
  { icon: "UtensilsCrossed", label: "Set menu" },
  { icon: "Flame", label: "Live grill" },
  { icon: "Gift", label: "Welcome gift" },
  { icon: "Theater", label: "Performance" },
  { icon: "Armchair", label: "Reserved seating" },
  { icon: "Users", label: "Group friendly" },
];

/** Ready-made covers (already in /public/images/events) so an event looks good without uploading a photo. */
export const EVENT_COVERS = [
  { label: "Acoustic night", src: "/images/events/acoustic-night.jpg" },
  { label: "Chef's table", src: "/images/events/chef-table.jpg" },
  { label: "Festival dinner", src: "/images/events/diwali-dinner.jpg" },
  { label: "Food festival", src: "/images/events/italian-festival.jpg" },
];

/** Half-hour slots (8:00 AM – 11:30 PM) for the start / end time pickers. Events end the same day. */
export const EVENT_TIME_OPTIONS = Array.from({ length: 32 }, (_, i) => {
  const mins = 8 * 60 + i * 30;
  const h24 = Math.floor(mins / 60);
  const h = ((h24 + 11) % 12) + 1;
  return `${h}:${String(mins % 60).padStart(2, "0")} ${h24 < 12 ? "AM" : "PM"}`;
});

const MONTHS_SHORT = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** "2026-10-25" → { day: "25", dayPadded: "25", month: "OCT", weekday: "Sun" } */
export function getDateParts(date) {
  const d = new Date(`${date}T12:00:00`);
  return {
    day: String(d.getDate()),
    dayPadded: String(d.getDate()).padStart(2, "0"),
    month: MONTHS_SHORT[d.getMonth()],
    monthName: d.toLocaleString("en-US", { month: "short" }),
    weekday: WEEKDAYS_SHORT[d.getDay()],
  };
}

export const startTime = (time) => time.split(" – ")[0];
