import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import UserSidebar from "./UserSidebar";
import UserTopbar from "./UserTopbar";
import ToastHost from "./ToastHost";
import CartModal from "@/components/pages/user/menu/CartModal";
import useUserAppearance from "@/hooks/user/useUserAppearance";
import { useSyncMenuToStore } from "@/hooks/user/useUserDishes";

/** Adds `.user-theme` to <html> so portalled shadcn overlays (sheet, dialog, menus) are themed too. */
function useUserTheme() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("user-theme");
    return () => root.classList.remove("user-theme");
  }, []);
}

/** Customer dashboard shell: sidebar + sticky top bar + routed page + cart drawer + toast. */
export default function UserDashboardLayout() {
  useUserTheme();
  useUserAppearance();
  useSyncMenuToStore();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);

  return (
    <SidebarProvider>
      <div className="user-theme flex min-h-svh w-full bg-background font-sans text-foreground antialiased">
        <UserSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <UserTopbar />
          <main className="mx-auto w-full max-w-[1280px] min-w-0 flex-1 overflow-x-clip px-4 pb-10 pt-5 sm:px-6">
            <Outlet />
          </main>
        </div>
      </div>
      <CartModal />
      <ToastHost />
    </SidebarProvider>
  );
}
