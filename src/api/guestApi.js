/**
 * Website guest (role "customer"): place, list and cancel their own orders.
 * Everything is stored in the database, so the owner sees each order in the Orders page right away.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import useAuthStore from "@/stores/authStore";

export const guestKeys = {
  orders: (userId) => ["guest", "orders", userId],
  tables: ["public", "tables"],
};

/** The signed-in guest's orders, newest first. Refreshes every 20 s so the tracker follows the kitchen. */
export function useMyOrders() {
  const userId = useAuthStore((s) => s.user?.id);
  const role = useAuthStore((s) => s.user?.role);
  return useQuery({
    queryKey: guestKeys.orders(userId),
    queryFn: () => api.get("/my/orders"),
    enabled: Boolean(userId) && role === "customer",
    refetchInterval: 20_000,
  });
}

export function usePlaceOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload) => api.post("/my/orders", payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["guest", "orders"] });
      qc.invalidateQueries({ queryKey: guestKeys.tables });
    },
  });
}

export function useCancelMyOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => api.post(`/my/orders/${id}/cancel`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["guest", "orders"] });
      qc.invalidateQueries({ queryKey: guestKeys.tables });
    },
  });
}

/** Dine-in tables that are free right now. */
export function useFreeTables(enabled = true) {
  return useQuery({
    queryKey: guestKeys.tables,
    queryFn: () => api.get("/public/tables"),
    enabled,
    staleTime: 15_000,
  });
}
