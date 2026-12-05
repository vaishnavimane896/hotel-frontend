import { useCallback, useMemo } from "react";
import { usePersistentCollection } from "@/lib/usePersistentCollection";
import { useCustomerMenu } from "@/hooks/useCustomerMenu";
import useCustomerGate from "@/hooks/public/useCustomerGate";

/**
 * Customer cart. Only { key, id, qty, note } is stored; name, price, photo and availability are read
 * from the live menu every time, so the guest never pays a stale price and a dish the owner removed
 * simply disappears from the cart. A dish with a special request gets its own line (key = id::note).
 */
export function usePublicCart() {
  const [lines, setLines] = usePersistentCollection("user-cart", []);
  const { byId } = useCustomerMenu();
  const { requireLogin } = useCustomerGate();

  const items = useMemo(
    () => lines.flatMap((l) => {
      const d = byId.get(l.id);
      if (!d) return [];
      return [{ key: l.key || l.id, id: l.id, qty: l.qty, note: l.note, name: d.name, price: d.price, image: d.image, veg: d.veg, available: d.available, category: d.categoryName }];
    }),
    [lines, byId],
  );

  const add = useCallback(
    (dish, qty = 1, note) => {
      if (!dish || dish.available === false) return false;
      if (!requireLogin("Sign in to add dishes to your cart.")) return false;
      const clean = note?.trim() || undefined;
      const key = clean ? `${dish.id}::${clean}` : dish.id;
      setLines((cur) => {
        const found = cur.find((l) => (l.key || l.id) === key);
        if (found) return cur.map((l) => ((l.key || l.id) === key ? { ...l, qty: Math.min(30, l.qty + qty) } : l));
        return [...cur, { key, id: dish.id, qty: Math.min(30, qty), ...(clean ? { note: clean } : {}) }];
      });
      return true;
    },
    [setLines, requireLogin],
  );

  const setQty = useCallback(
    (key, qty) => setLines((cur) => (qty <= 0 ? cur.filter((l) => (l.key || l.id) !== key) : cur.map((l) => ((l.key || l.id) === key ? { ...l, qty: Math.min(30, qty) } : l)))),
    [setLines],
  );
  const remove = useCallback((key) => setLines((cur) => cur.filter((l) => (l.key || l.id) !== key)), [setLines]);
  const clear = useCallback(() => setLines([]), [setLines]);

  /** One-tap stepper used on dish cards: + adds a plain line, − trims the most recent line of that dish. */
  const inc = useCallback((dish) => add(dish, 1), [add]);
  const dec = useCallback(
    (id) => {
      const mine = items.filter((l) => l.id === id);
      const target = mine.find((l) => l.key === id) || mine[mine.length - 1];
      if (target) setQty(target.key, target.qty - 1);
    },
    [items, setQty],
  );
  const qtyOf = useCallback((id) => items.filter((l) => l.id === id).reduce((n, l) => n + l.qty, 0), [items]);

  const removeUnavailable = useCallback(() => {
    const gone = new Set(items.filter((l) => !l.available).map((l) => l.key));
    setLines((cur) => cur.filter((l) => !gone.has(l.key || l.id)));
  }, [items, setLines]);

  const count = useMemo(() => items.reduce((n, l) => n + l.qty, 0), [items]);
  const subtotal = useMemo(() => items.filter((l) => l.available).reduce((s, l) => s + l.qty * l.price, 0), [items]);
  const unavailable = useMemo(() => items.filter((l) => !l.available), [items]);

  return { items, add, setQty, remove, clear, inc, dec, qtyOf, count, subtotal, unavailable, removeUnavailable };
}
