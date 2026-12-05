/**
 * Events API hooks.
 *  - usePublicEvents(): website + customer dashboard, published events only (no login).
 *  - useOwnerEvents():  owner dashboard, drafts included.
 *  - useEventList():    picks the right one for whoever is looking (used by booking rules).
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import useAuthStore from "@/stores/authStore";

export const eventKeys = {
  all: ["events"],
  public: ["events", "public"],
  owner: ["events", "owner"],
};

export function usePublicEvents({ enabled = true } = {}) {
  return useQuery({ queryKey: eventKeys.public, queryFn: () => api.get("/public/events"), enabled, staleTime: 15_000 });
}

export function useOwnerEvents({ enabled = true } = {}) {
  return useQuery({ queryKey: eventKeys.owner, queryFn: () => api.get("/events"), enabled });
}

const EMPTY = [];

/** Dashboard users (owner / staff) get every event, everybody else the published ones. */
export function useEventList() {
  const role = useAuthStore((s) => s.user?.role);
  const isDashboard = role === "owner" || role === "staff";
  const owner = useOwnerEvents({ enabled: isDashboard });
  const pub = usePublicEvents({ enabled: !isDashboard });
  const q = isDashboard ? owner : pub;
  return { events: q.data ?? EMPTY, isLoading: q.isLoading, isError: q.isError, isDashboard };
}

const refresh = (qc) => qc.invalidateQueries({ queryKey: eventKeys.all });

export function useCreateEvent() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (data) => api.post("/events", data), onSuccess: () => refresh(qc) });
}

export function useUpdateEvent() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, ...data }) => api.patch(`/events/${id}`, data), onSuccess: () => refresh(qc) });
}

export function useDeleteEvent() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (id) => api.delete(`/events/${id}`), onSuccess: () => refresh(qc) });
}
