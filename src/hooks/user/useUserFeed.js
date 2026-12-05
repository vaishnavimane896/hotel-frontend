import { useMemo } from "react";
import useNow from "@/hooks/useNow";
import { useMyOrders } from "@/api/guestApi";
import { useMyBookings } from "@/api/bookingsApi";
import { useAccountStore } from "@/context/user/userAccountStore";
import { formatDate, inr, orderTotal } from "@/lib/userData";

const timeAgo = (ms, now) => {
  const mins = Math.max(0, Math.round((now - ms) / 60000));
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  return hours < 24 ? `${hours}h ago` : formatDate(ms);
};

/** The customer's notifications, built from their real orders and bookings (newest first). One source for the bell, the badge and the inbox page. */
export default function useUserFeed() {
  const orders = useMyOrders().data;
  const bookings = useMyBookings().data;
  const dismissedIds = useAccountStore((s) => s.dismissedIds);
  const readIds = useAccountStore((s) => s.readIds);
  const now = useNow();

  const items = useMemo(() => {
    const fromOrders = (orders || []).map((o) => {
      const last = o.history?.[o.history.length - 1]?.at || o.placedAt;
      return {
        id: `order-${o.code}-${o.status}`,
        at: last,
        category: "orders",
        kind: "order",
        title: `Order ${o.code} is ${o.status}`,
        preview: `${o.items?.length || 0} item(s) · ${inr(orderTotal(o))}`,
        body: `Your order placed on ${formatDate(o.placedAt)} is ${o.status.toLowerCase()}. Total ${inr(orderTotal(o))}.`,
        time: timeAgo(last, now),
      };
    });
    const fromBookings = (bookings || []).map((b) => ({
      id: `booking-${b.code || b.id}-${b.status}`,
      at: b.createdAt || 0,
      category: "orders",
      kind: "booking",
      title: `Booking ${b.id} is ${b.status}`,
      preview: `${b.eventTitle || "Private event"} · ${b.guests} guest${b.guests === 1 ? "" : "s"}`,
      body: `${b.eventTitle || "Private event"} on ${formatDate(b.date)} at ${b.time} for ${b.guests} guest${b.guests === 1 ? "" : "s"}.`,
      time: timeAgo(b.createdAt || now, now),
    }));
    return [...fromOrders, ...fromBookings].sort((a, b) => b.at - a.at).filter((n) => !dismissedIds.includes(n.id));
  }, [orders, bookings, dismissedIds, now]);

  const unread = useMemo(() => items.filter((n) => !readIds.includes(n.id)).length, [items, readIds]);
  return { items, unread };
}
