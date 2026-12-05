import { useCallback, useMemo } from "react";
import { usePersistentCollection } from "@/lib/usePersistentCollection";
import { useCancelRemoteBooking, useCreateRemoteBooking, useMyBookings, useOwnerBookings, useSetRemoteBookingStatus } from "@/api/bookingsApi";
import useAuthStore from "@/stores/authStore";
import { initialTables } from "@/data/tablesData";
import { SEED_BOOKINGS } from "@/data/bookingsData";
import { STATUS, customerCancelState, freeTablesFor, isOpen, largestTable } from "@/lib/bookingUtils";

const EMPTY = [];
const nextId = (list) => `TBK-${Math.max(1000, ...list.map((b) => parseInt(String(b.id).split("-")[1], 10) || 0)) + 1}`;
const log = (status, by, extra = {}) => ({ status, at: Date.now(), by, ...extra });
const errorText = (err) => err?.response?.data?.message || err?.message || "Something went wrong. Please try again.";

/**
 * Single source of truth for every booking.
 *  - Event tickets and private-event inquiries live on the SERVER: a guest's request is visible to the restaurant
 *    on any device, and the restaurant's decision comes back to the guest.
 *  - Table reservations are still stored in this browser (they depend on the browser-stored table layout).
 *
 * createBooking() / setStatus() answer straight away for tables and return a Promise for server bookings;
 * `await` them (await also works on the immediate answer). Both resolve to { ok, ... } and never throw.
 */
export function useBookings() {
  const role = useAuthStore((s) => s.user?.role);
  const isDashboard = role === "owner" || role === "staff";
  const isGuest = role === "customer";

  const [localBookings, setLocalBookings] = usePersistentCollection("bookings", SEED_BOOKINGS);
  const [tables] = usePersistentCollection("tables", initialTables);
  const [mineIds, setMineIds] = usePersistentCollection("user-bookings", []);

  const ownerQuery = useOwnerBookings({ enabled: isDashboard });
  const myQuery = useMyBookings({ enabled: isGuest });
  const remote = (isDashboard ? ownerQuery.data : isGuest ? myQuery.data : null) ?? EMPTY;
  const remoteIds = useMemo(() => new Set(remote.map((b) => b.id)), [remote]);

  const createRemote = useCreateRemoteBooking();
  const cancelRemote = useCancelRemoteBooking();
  const statusRemote = useSetRemoteBookingStatus();

  // Only table reservations are read from the browser; older event entries saved there are ignored.
  const localTables = useMemo(() => localBookings.filter((b) => b.kind === "table"), [localBookings]);
  const bookings = useMemo(() => [...remote, ...localTables].sort((a, b) => b.createdAt - a.createdAt), [remote, localTables]);

  const mine = useMemo(
    () => [...(isGuest ? remote : EMPTY), ...localTables.filter((b) => mineIds.includes(b.id))].sort((a, b) => b.createdAt - a.createdAt),
    [remote, localTables, mineIds, isGuest],
  );
  const openMineCount = useMemo(() => mine.filter(isOpen).length, [mine]);
  const maxPartySize = useMemo(() => largestTable(tables), [tables]);

  /** Seats left, from the server's count of active bookings (works for visitors who aren't signed in). */
  const eventSeatsLeft = useCallback((event) => Math.max(0, (event.capacity ?? 0) - (event.seatsTaken ?? 0)), []);

  /**
   * draft: { kind, name, phone, email, guests, date, time, note, ...kind specific }
   * Tables are validated here against the latest saved bookings (so two tabs can't take the same table);
   * event tickets and private inquiries are validated by the server (so two guests can't take the last seats).
   */
  const createBooking = useCallback(
    (draft) => {
      if (draft.kind !== "table") {
        const payload = { ...draft, name: draft.name.trim(), phone: draft.phone.trim(), email: (draft.email || "").trim(), note: (draft.note || "").trim(), guests: Number(draft.guests) };
        return createRemote.mutateAsync(payload).then((booking) => ({ ok: true, booking })).catch((err) => ({ ok: false, error: errorText(err) }));
      }

      let result = { ok: false, error: "Could not save the booking." };
      setLocalBookings((current) => {
        const base = {
          id: nextId(current), kind: "table", name: draft.name.trim(), phone: draft.phone.trim(), email: (draft.email || "").trim(),
          guests: Number(draft.guests), date: draft.date, time: draft.time, note: (draft.note || "").trim() || undefined,
          createdAt: Date.now(), source: "Website",
        };
        const free = freeTablesFor({ tables, bookings: current, date: draft.date, time: draft.time, guests: base.guests, section: draft.section || "Any" });
        if (!free.length) { result = { ok: false, error: "That slot was just taken. Please pick another time." }; return current; }
        const t = free[0];
        const booking = {
          ...base, status: STATUS.PENDING, tableId: t.id, tableLabel: `${t.number} · ${t.name}`, section: t.section,
          occasion: draft.occasion && draft.occasion !== "None" ? draft.occasion : undefined,
          preorder: draft.preorder?.length ? draft.preorder : undefined,
          preorderTotal: draft.preorder?.length ? draft.preorder.reduce((s, l) => s + l.price * l.qty, 0) : undefined,
          history: [log(STATUS.PENDING, "Guest")],
        };
        result = { ok: true, booking };
        return [booking, ...current];
      });
      if (result.ok) setMineIds((cur) => [result.booking.id, ...cur]);
      return result;
    },
    [setLocalBookings, setMineIds, tables, createRemote],
  );

  /** Guest-side cancel — only while the cancellation window is open. Resolves true / false. */
  const cancelMine = useCallback(
    (id) => {
      const target = mine.find((b) => b.id === id);
      if (!target || !customerCancelState(target).ok) return false;
      if (remoteIds.has(id)) return cancelRemote.mutateAsync(id).then(() => true).catch(() => false);
      setLocalBookings((cur) => cur.map((b) => (b.id === id ? { ...b, status: STATUS.CANCELLED, cancelReason: "Cancelled by guest", history: [...(b.history || []), log(STATUS.CANCELLED, "Guest")] } : b)));
      return true;
    },
    [mine, remoteIds, cancelRemote, setLocalBookings],
  );

  /** Restaurant-side status change. Resolves { ok, error }. */
  const setStatus = useCallback(
    (id, status, reason) => {
      if (remoteIds.has(id)) {
        return statusRemote.mutateAsync({ id, status, reason }).then(() => ({ ok: true })).catch((err) => ({ ok: false, error: errorText(err) }));
      }
      let result = { ok: true };
      setLocalBookings((cur) => {
        if (!cur.some((b) => b.id === id)) { result = { ok: false, error: "Booking not found." }; return cur; }
        return cur.map((b) => b.id === id ? {
          ...b, status, ...(reason ? { cancelReason: reason } : {}),
          history: [...(b.history || []), log(status, "Restaurant", reason ? { reason } : {})],
        } : b);
      });
      return result;
    },
    [remoteIds, statusRemote, setLocalBookings],
  );

  return { bookings, tables, mine, openMineCount, maxPartySize, eventSeatsLeft, createBooking, cancelMine, setStatus };
}

/** Light-weight hook for event cards: seats left, from the server's count of active bookings. */
export function useEventSeats() {
  return useCallback((event) => Math.max(0, (event.capacity ?? 0) - (event.seatsTaken ?? 0)), []);
}
