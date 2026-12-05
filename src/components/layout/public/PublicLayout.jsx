import { useEffect, useRef } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import PublicNavbar from "./PublicNavbar";
import PublicFooter from "./PublicFooter";
import SearchCommandDialog from "./SearchCommandDialog";
import CartSheet from "@/components/pages/public/cart/CartSheet";
import WishlistSheet from "@/components/pages/public/cart/WishlistSheet";
import CheckoutDialog from "@/components/pages/public/cart/CheckoutDialog";
import MyOrdersSheet from "@/components/pages/public/cart/MyOrdersSheet";
import DishDetailDialog from "@/components/pages/public/menu/DishDetailDialog";
import TableBookingDialog from "@/components/pages/public/booking/TableBookingDialog";
import MyBookingsSheet from "@/components/pages/public/booking/MyBookingsSheet";
import { PublicUiProvider } from "@/context/public/PublicUiProvider";
import { usePublicUi } from "@/context/public/publicUiStore";

/**
 * Smooth-scrolls to #hash targets, otherwise resets to top on navigation.
 * Special hash "#book-table" opens the table-booking dialog from ANY page/link, then clears itself.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const { openPanel } = usePublicUi();
  const skipScroll = useRef(false);

  useEffect(() => {
    if (hash === "#book-table") {
      skipScroll.current = true;
      navigate(pathname, { replace: true }); // clear the hash first, so Back never re-triggers the booking
      openPanel("table-booking"); // sends guests to /login when nobody is signed in
      return;
    }
    if (skipScroll.current) { skipScroll.current = false; return; }
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash, navigate, openPanel]);
  return null;
}

/** Every customer overlay in one place, each driven by the shared "panel" state. */
function Overlays() {
  const { panel, openPanel, closePanel } = usePublicUi();
  const sheet = (name) => ({ open: panel === name, onOpenChange: (o) => (o ? openPanel(name) : closePanel()) });
  return (
    <>
      <CartSheet {...sheet("cart")} />
      <WishlistSheet {...sheet("wishlist")} />
      <CheckoutDialog />
      <MyOrdersSheet />
      <MyBookingsSheet />
      <TableBookingDialog />
      <DishDetailDialog />
      <SearchCommandDialog />
    </>
  );
}

/**
 * Applies the customer theme to <html> while the customer site is mounted, so portalled
 * shadcn overlays (sheets, dialogs, menus) are themed too. Removed on leaving, so the owner dashboard is untouched.
 */
function useCustomerTheme() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("customer-theme");
    return () => root.classList.remove("customer-theme");
  }, []);
}

/** Customer-facing shell: sticky navbar, page outlet, footer and all customer overlays. */
export default function PublicLayout() {
  useCustomerTheme();
  return (
    <PublicUiProvider>
      <div className="customer-theme flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <ScrollManager />
        <PublicNavbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <PublicFooter />
        <Overlays />
      </div>
    </PublicUiProvider>
  );
}
