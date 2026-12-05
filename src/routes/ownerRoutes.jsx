import { Navigate } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import RequireAuth from "./RequireAuth";
import { page } from "./lazy";
import { OWNER_BASE } from "./paths";

/** Owner / admin dashboard — served from /dashboard/owner. Only "owner" and "staff" accounts get in. */
export const ownerRoutes = [
  { path: "/dashboard", element: <Navigate to={OWNER_BASE} replace /> },
  { path: "/owner/dashboard", element: <Navigate to={OWNER_BASE} replace /> },
  {
    path: OWNER_BASE,
    element: <RequireAuth roles={["owner", "staff"]}>{page(() => import("@/components/layout/owner/OwnerLayout"))}</RequireAuth>,
    children: [
      { index: true, element: page(() => import("@/pages/owner/OwnerDashboardOverview")) },
      { path: "orders", element: page(() => import("@/pages/owner/OrdersModule")) },
      { path: "tables", element: page(() => import("@/pages/owner/TablesModule")) },
      { path: "bookings", element: page(() => import("@/pages/owner/BookingsModule")) },
      { path: "events", element: page(() => import("@/pages/owner/EventsModule")) },
      { path: "event-requests", element: page(() => import("@/pages/owner/EventRequestsModule")) },
      { path: "menu", element: page(() => import("@/pages/owner/MenuModule")) },
      { path: "digital-menu", element: page(() => import("@/pages/owner/settings/DigitalMenuSettings")) },
      { path: "inventory", element: page(() => import("@/pages/owner/InventoryModule")) },
      { path: "customers", element: page(() => import("@/pages/owner/CustomersModule")) },
      { path: "staff", element: page(() => import("@/pages/owner/StaffModule")) },
      { path: "profile", element: page(() => import("@/pages/owner/ProfileModule")) },
      {
        path: "settings",
        element: page(() => import("@/pages/owner/settings/SettingsLayout")),
        children: [
          { index: true, element: <Navigate to="restaurant" replace /> },
          { path: "restaurant", element: page(() => import("@/pages/owner/settings/RestaurantSettings")) },
          { path: "business", element: page(() => import("@/pages/owner/settings/BusinessSettings")) },
          { path: "digital-menu", element: page(() => import("@/pages/owner/settings/DigitalMenuSettings")) },
          { path: "system", element: page(() => import("@/pages/owner/settings/SystemModule")) },
          { path: "orders", element: page(() => import("@/pages/owner/settings/OrdersSettingsPage")) },
          { path: "menu", element: page(() => import("@/pages/owner/settings/MenuSettingsPage")) },
          { path: "tables", element: page(() => import("@/pages/owner/settings/TablesSettingsPage")) },
          { path: "payments", element: page(() => import("@/pages/owner/settings/PaymentSettingsPage")) },
          { path: "notifications", element: page(() => import("@/pages/owner/settings/NotificationSettingsPage")) },
          { path: "staff", element: page(() => import("@/pages/owner/settings/StaffPermissionsSettingsPage")) },
          { path: "security", element: page(() => import("@/pages/owner/settings/SecuritySettingsPage")) },
          { path: "*", element: <NotFound compact /> },
        ],
      },
      { path: "*", element: <NotFound compact /> },
    ],
  },
];
