import NotFound from "@/pages/NotFound";
import RequireAuth from "./RequireAuth";
import { page } from "./lazy";
import { USER_BASE } from "./paths";

/** Customer dashboard — served from /dashboard/user. Only "customer" accounts get in. */
export const userRoutes = [
  {
    path: USER_BASE,
    element: <RequireAuth roles={["customer"]}>{page(() => import("@/components/layout/user/UserDashboardLayout"))}</RequireAuth>,
    children: [
      { index: true, element: page(() => import("@/pages/user/UserDashboard")) },
      { path: "menu", element: page(() => import("@/pages/user/UserMenu")) },
      { path: "events", element: page(() => import("@/pages/user/UserEvents")) },
      { path: "profile", element: page(() => import("@/pages/user/UserProfile")) },
      { path: "notifications", element: page(() => import("@/pages/user/UserNotifications")) },
      { path: "payments", element: page(() => import("@/pages/user/UserPayments")) },
      { path: "settings", element: page(() => import("@/pages/user/UserSettings")) },
      { path: "orders", element: page(() => import("@/pages/user/UserOrders")) },
      { path: "bookings", element: page(() => import("@/pages/user/UserBookings")) },
      { path: "wishlist", element: page(() => import("@/pages/user/UserWishlist")) },
      { path: "*", element: <NotFound compact /> },
    ],
  },
];
