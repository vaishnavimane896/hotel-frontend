import { useEffect, useMemo, useState } from "react";
import { useRestaurantInfo } from "@/api/restaurantApi";

const clean = (v) => (typeof v === "string" ? v.trim() : "");
const TIME_RE = /^(\d{1,2}):(\d{2})$/;

const toMins = (hhmm) => {
  const m = TIME_RE.exec(clean(hhmm));
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  return h > 23 || min > 59 ? null : h * 60 + min;
};
const fmt = (mins) => {
  const h = Math.floor(mins / 60);
  return `${((h + 11) % 12) + 1}:${String(mins % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

/**
 * Live snapshot of the restaurant's name/address for non-React helpers (lib/ics.js calendar export).
 * useBusiness() keeps it current; components should call the hook instead.
 */
export const BUSINESS = { name: "", address: "" };

export const telHref = (phone) => (clean(phone) ? `tel:${clean(phone).replace(/[^\d+]/g, "")}` : "");

const SOCIALS = [
  { name: "instagram", label: "Instagram" },
  { name: "facebook", label: "Facebook" },
  { name: "youtube", label: "YouTube" },
];
const toUrl = (v) => {
  const s = clean(v);
  if (!s) return "";
  return /^https?:\/\//i.test(s) ? s : `https://${s}`;
};

/** Ticks once a minute so the "Open now" badge stays right without a reload. */
function useMinuteClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

/**
 * The restaurant's own details for the public website, read from the owner's profile.
 * Every field can be "" (the owner has not filled it in yet): callers hide blocks with empty data.
 * `hours` and `status` exist only when BOTH opening and closing times are set.
 */
export function useBusiness() {
  const { data, isLoading } = useRestaurantInfo();
  const now = useMinuteClock();

  useEffect(() => {
    BUSINESS.name = clean(data?.name);
    BUSINESS.address = [clean(data?.address), clean(data?.city), [clean(data?.state), clean(data?.pincode)].filter(Boolean).join(" "), clean(data?.country)].filter(Boolean).join(", ");
  }, [data]);

  return useMemo(() => {
    const d = data || {};
    const name = clean(d.name);
    const street = clean(d.address);
    const city = clean(d.city);
    const region = [clean(d.state), clean(d.pincode)].filter(Boolean).join(" ");
    const address = [street, city, region, clean(d.country)].filter(Boolean).join(", ");
    const shortAddress = street ? street.split(",")[0].trim() : city;
    const mapQuery = [name, street, city, region].filter(Boolean).join(", ");

    const open = toMins(d.openingTime);
    const close = toMins(d.closingTime);
    const hours = open !== null && close !== null && open !== close
      ? { open, close, label: `${fmt(open)} – ${fmt(close)}`, days: "Open every day" }
      : null;

    let status = null;
    if (hours) {
      const m = now.getHours() * 60 + now.getMinutes();
      const isOpen = hours.open < hours.close ? m >= hours.open && m < hours.close : m >= hours.open || m < hours.close;
      status = isOpen
        ? { open: true, text: `Open now · closes ${fmt(hours.close)}` }
        : { open: false, text: `Closed · opens ${fmt(hours.open)}` };
    }

    const social = SOCIALS.map((s) => ({ ...s, url: toUrl(d.social?.[s.name]) })).filter((s) => s.url);
    const phone = clean(d.phone);

    return {
      isLoading,
      name,
      type: clean(d.type) || clean(d.cuisineType),
      tagline: clean(d.tagline),
      logo: clean(d.logo),
      address,
      shortAddress,
      phone,
      email: clean(d.email),
      website: clean(d.website),
      hours,
      status,
      mapQuery,
      social,
      telHref: telHref(phone),
      directionsHref: mapQuery ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapQuery)}` : "",
    };
  }, [data, isLoading, now]);
}
