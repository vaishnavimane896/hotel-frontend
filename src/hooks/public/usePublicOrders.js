import { useCallback, useMemo } from "react";
import { useCancelMyOrder, useFreeTables, useMyOrders, usePlaceOrder } from "@/api/guestApi";
import { getErrorMessage } from "@/lib/api";
import { isActive } from "@/lib/orderUtils";

/**
 * Customer-side ordering over the real backend: orders are stored in the database, so the owner
 * sees them in the Orders page right away and the tracker follows every status the kitchen sets.
 */
export function usePublicOrders({ withTables = false } = {}) {
  const ordersQ = useMyOrders();
  const tablesQ = useFreeTables(withTables);
  const place = usePlaceOrder();
  const cancel = useCancelMyOrder();

  const mine = useMemo(
    () => [...(ordersQ.data || [])].sort((a, b) => b.placedAt - a.placedAt),
    [ordersQ.data],
  );
  const activeCount = useMemo(() => mine.filter(isActive).length, [mine]);

  /** Resolves with the created order; rejects with the axios error (use getErrorMessage / getFieldErrors). */
  const placeOrder = useCallback((payload) => place.mutateAsync(payload), [place]);

  /** Resolves { ok: true } or { ok: false, message } (server explains why it can no longer be cancelled). */
  const cancelOrder = useCallback(
    async (id) => {
      try {
        await cancel.mutateAsync(id);
        return { ok: true };
      } catch (err) {
        return { ok: false, message: getErrorMessage(err) };
      }
    },
    [cancel],
  );

  return {
    mine,
    activeCount,
    isLoading: ordersQ.isLoading,
    isError: ordersQ.isError,
    freeTables: tablesQ.data || [],
    tablesLoading: tablesQ.isLoading,
    placeOrder,
    placing: place.isPending,
    cancelOrder,
    cancelling: cancel.isPending,
  };
}
