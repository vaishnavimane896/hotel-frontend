import { useCallback, useMemo, useState } from "react";
import { PublicUiContext } from "./publicUiStore";
import useCustomerGate from "@/hooks/public/useCustomerGate";

// Panels that need an account, with the message shown on the login page.
const LOGIN_REQUIRED = {
  cart: "Sign in to view your cart.",
  checkout: "Sign in to place your order.",
  orders: "Sign in to see your orders.",
  bookings: "Sign in to see your bookings.",
  "table-booking": "Sign in to reserve a table.",
  wishlist: "Sign in to see your saved dishes.",
};

/**
 * One place that knows which customer overlay is open.
 * panel: "cart" | "wishlist" | "checkout" | "orders" | "bookings" | "table-booking" | "search" | null
 * Only one panel is open at a time, and opening a panel closes the dish modal.
 * openPanel(name, data) — `data` is optional context (e.g. prefilled booking details).
 */
export function PublicUiProvider({ children }) {
  const [dish, setDish] = useState(null);
  const [panel, setPanel] = useState(null);
  const [panelData, setPanelData] = useState(null);
  const { requireLogin } = useCustomerGate();

  const openDish = useCallback((d) => { setPanel(null); setPanelData(null); setDish(d); }, []);
  const closeDish = useCallback(() => setDish(null), []);
  /** Returns false (and sends the visitor to /login) when the panel needs an account and nobody is signed in. */
  const openPanel = useCallback((name, data = null) => {
    if (LOGIN_REQUIRED[name] && !requireLogin(LOGIN_REQUIRED[name])) { setDish(null); return false; }
    setDish(null); setPanelData(data); setPanel(name);
    return true;
  }, [requireLogin]);
  const closePanel = useCallback(() => { setPanel(null); setPanelData(null); }, []);

  const value = useMemo(
    () => ({ dish, panel, panelData, openDish, closeDish, openPanel, closePanel }),
    [dish, panel, panelData, openDish, closeDish, openPanel, closePanel],
  );
  return <PublicUiContext.Provider value={value}>{children}</PublicUiContext.Provider>;
}
