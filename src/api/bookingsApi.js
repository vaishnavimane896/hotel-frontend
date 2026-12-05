/**
 * Booking API hooks (event tickets + private-event inquiries; table bookings still live in the browser).
 *  - useOwnerBookings(): the restaurant's list of every booking (dashboard, refreshed every 15 s).
 *  - useMyBookings():    the signed-in guest's own bookings.
 *  - mutations for the guest (create / cancel) and the restaurant (change status).
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { eventKeys } from "@/api/eventsApi";

export const bookingKeys = { all: ["bookings"], owner: ["bookings", "owner"], mine: ["bookings", "mine"] };

export function useOwnerBookings({ enabled = true } = {}) {
  return useQuery({ queryKey: bookingKeys.owner, queryFn: () => api.get("/bookings"), enabled, refetchInterval: 15_000 });
}

export function useMyBookings({ enabled = true } = {}) {
  return useQuery({ queryKey: bookingKeys.mine, queryFn: () => api.get("/my/bookings"), enabled, refetchInterval: 30_000 });
}

/** Bookings change how many seats an event has left, so events are refreshed too. */
function useRefresh() {
  const qc = useQueryClient();
  return () => Promise.all([qc.invalidateQueries({ queryKey: bookingKeys.all }), qc.invalidateQueries({ queryKey: eventKeys.all })]);
}

export function useCreateRemoteBooking() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: (data) => api.post("/my/bookings", data), onSuccess: refresh });
}

export function useCancelRemoteBooking() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: (id) => api.post(`/my/bookings/${id}/cancel`), onSuccess: refresh });
}

export function useSetRemoteBookingStatus() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: ({ id, status, reason }) => api.patch(`/bookings/${id}/status`, { status, ...(reason ? { reason } : {}) }), onSuccess: refresh });
}
