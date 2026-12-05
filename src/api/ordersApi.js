/**
 * Orders API hooks.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const orderKeys = {
  all: ["orders"],
  lists: () => [...orderKeys.all, "list"],
  list: (params) => [...orderKeys.lists(), params],
  order: (id) => [...orderKeys.all, id],
};

/* ---------- Queries ---------- */

export function useOrders(params = {}) {
  return useQuery({
    queryKey: orderKeys.list(params),
    queryFn: () => api.get("/orders", { params }),
    // Refresh every 30 s so live orders stay updated
    refetchInterval: 30_000,
  });
}

export function useOrder(id) {
  return useQuery({
    queryKey: orderKeys.order(id),
    queryFn: () => api.get(`/orders/${id}`),
    enabled: Boolean(id),
  });
}

/* ---------- Mutations ---------- */

export function useCreateOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => api.post("/orders", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orderKeys.lists() });
      qc.invalidateQueries({ queryKey: ["tables"] });
    },
  });
}

export function useUpdateOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }) => api.patch(`/orders/${id}`, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: orderKeys.lists() });
      qc.invalidateQueries({ queryKey: orderKeys.order(id) });
    },
  });
}

export function useChangeOrderStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status, cancelReason }) =>
      api.patch(`/orders/${id}/status`, { status, cancelReason }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orderKeys.all });
      qc.invalidateQueries({ queryKey: ["tables"] });
    },
  });
}

export function useBulkAdvanceOrders() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (ids) => api.post("/orders/bulk-advance", { ids }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orderKeys.all });
      qc.invalidateQueries({ queryKey: ["tables"] });
    },
  });
}
