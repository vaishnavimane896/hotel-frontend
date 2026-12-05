import { useCallback } from "react";
import { usePersistentCollection } from "@/lib/usePersistentCollection";
import useCustomerGate from "@/hooks/public/useCustomerGate";

/** Saved dish ids for the customer (heart icon). */
export function usePublicWishlist() {
  const [ids, setIds] = usePersistentCollection("user-wishlist", []);
  const { requireLogin } = useCustomerGate();
  const toggle = useCallback(
    (id) => {
      if (!requireLogin("Sign in to save dishes.")) return;
      setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
    },
    [setIds, requireLogin],
  );
  const has = useCallback((id) => ids.includes(id), [ids]);
  return { ids, toggle, has, count: ids.length };
}
