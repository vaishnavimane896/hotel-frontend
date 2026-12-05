/**
 * Custom-event API hooks (a guest designs their own event, the restaurant approves it and the amount is worked out).
 *  - useEventRequestOptions(scope): the event types, categories, price list and rules.
 *  - useMyEventRequests():          the signed-in guest's own requests.
 *  - useOwnerEventRequests():       every request, for the dashboard (refreshed every 15 s).
 *  - usePendingEventRequestCount(): how many requests wait for approval (sidebar badge).
 *  - mutations: create / cancel (guest) and change status (restaurant).
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const eventRequestKeys = {
  all: ["event-requests"],
  options: (scope) => ["event-requests", "options", scope],
  owner: ["event-requests", "owner"],
  mine: ["event-requests", "mine"],
};

const OPTIONS_URL = { guest: "/my/event-requests/options", owner: "/event-requests/options" };

/** scope "guest" for the customer's form, "owner" for the dashboard (they sit behind different logins). */
export function useEventRequestOptions({ scope = "guest", enabled = true } = {}) {
  return useQuery({ queryKey: eventRequestKeys.options(scope), queryFn: () => api.get(OPTIONS_URL[scope]), enabled, staleTime: 5 * 60_000 });
}

export function useMyEventRequests({ enabled = true } = {}) {
  return useQuery({ queryKey: eventRequestKeys.mine, queryFn: () => api.get("/my/event-requests"), enabled, refetchInterval: 30_000 });
}

export function useOwnerEventRequests({ enabled = true } = {}) {
  return useQuery({ queryKey: eventRequestKeys.owner, queryFn: () => api.get("/event-requests"), enabled, refetchInterval: 15_000 });
}

/**
 * Number of requests waiting for approval, or 0 while loading. Shares the dashboard list, so the sidebar badge and the page
 * never disagree. A staff role without access to Events gets a 403: polling then stops instead of failing every 15 s.
 */
export function usePendingEventRequestCount() {
  const q = useQuery({
    queryKey: eventRequestKeys.owner,
    queryFn: () => api.get("/event-requests"),
    refetchInterval: (query) => (query.state.status === "error" ? false : 30_000),
  });
  return (q.data ?? []).filter((r) => r.status === "Pending").length;
}

const useRefresh = () => {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: eventRequestKeys.all });
};

export function useCreateEventRequest() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: (data) => api.post("/my/event-requests", data), onSuccess: refresh });
}

export function useCancelEventRequest() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: (id) => api.post(`/my/event-requests/${id}/cancel`), onSuccess: refresh });
}

export function useSetEventRequestStatus() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: ({ id, ...body }) => api.patch(`/event-requests/${id}/status`, body), onSuccess: refresh });
}

/** The message to show for a failed call: the server's text first. */
export const requestErrorText = (err) => err?.response?.data?.message || err?.message || "Something went wrong. Please try again.";
