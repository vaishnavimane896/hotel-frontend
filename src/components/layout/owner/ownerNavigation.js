import { OWNER_PATHS } from "@/routes/paths";
import EventRequestsBadge from "./EventRequestsBadge";
import {
  LayoutDashboard,
  ShoppingBag,
  Grid2X2,
  UtensilsCrossed,
  QrCode,
  Boxes,
  Users,
  UserCheck,
  User,
  Settings,
  CalendarCheck,
  PartyPopper,
  ClipboardList,
} from "lucide-react";

export const navigationItems = [
  {
    title: "Dashboard",
    url: OWNER_PATHS.overview,
    icon: LayoutDashboard,
    purpose: "Business overview",
    end: true,
  },
  {
    title: "Orders",
    url: OWNER_PATHS.orders,
    icon: ShoppingBag,
    purpose: "Manage restaurant orders",
  },
  {
    title: "Tables",
    url: OWNER_PATHS.tables,
    icon: Grid2X2,
    purpose: "Dine-in table management",
  },
  {
    title: "Bookings",
    url: OWNER_PATHS.bookings,
    icon: CalendarCheck,
    purpose: "Table reservations, event tickets and private events",
  },
  {
    title: "Events",
    url: OWNER_PATHS.events,
    icon: PartyPopper,
    purpose: "Create, publish and manage restaurant events",
  },
  {
    title: "Event Requests",
    url: OWNER_PATHS.eventRequests,
    icon: ClipboardList,
    purpose: "Approve events that guests design themselves",
    badge: EventRequestsBadge, // count of requests waiting for approval
  },
  {
    title: "Menu",
    url: OWNER_PATHS.menu,
    icon: UtensilsCrossed,
    purpose: "Categories, items, pricing, modifiers",
  },
  {
    title: "Digital Menu",
    url: OWNER_PATHS.digitalMenu,
    icon: QrCode,
    purpose: "QR menu, preview, appearance, publishing",
  },
  {
    title: "Inventory",
    url: OWNER_PATHS.inventory,
    icon: Boxes,
    purpose: "Stock and ingredient management",
  },
  {
    title: "Customers",
    url: OWNER_PATHS.customers,
    icon: Users,
    purpose: "Customer profiles and order history",
  },
  {
    title: "Staff",
    url: OWNER_PATHS.staff,
    icon: UserCheck,
    purpose: "Staff members, roles, permissions",
  },
  {
    title: "Profile",
    url: OWNER_PATHS.profile,
    icon: User,
    purpose: "Owner's personal profile/account",
  },
  {
    title: "Settings",
    url: OWNER_PATHS.settings,
    icon: Settings,
    purpose: "Restaurant and system configuration",
  },
];
