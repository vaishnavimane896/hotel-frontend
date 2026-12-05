import {
  Armchair,
  BarChart3,
  CalendarClock,
  LayoutGrid,
  Palette,
  QrCode,
  Search,
  Settings2,
  ShoppingBag,
  Smile,
} from "lucide-react";

/* ───────────────────────── tabs ───────────────────────── */
export const TABS = [
  { id: "general", label: "General & Access", icon: Settings2 },
  { id: "branding", label: "Branding", icon: Palette },
  { id: "qr", label: "QR Code", icon: QrCode },
  { id: "layout", label: "Layout", icon: LayoutGrid },
  { id: "self", label: "Self Ordering", icon: ShoppingBag },
  { id: "table", label: "Table & Pay", icon: Armchair },
  { id: "guest", label: "Guest Experience", icon: Smile },
  { id: "schedule", label: "Schedule", icon: CalendarClock },
  { id: "seo", label: "SEO & Sharing", icon: Search },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

export const PAGE_META = {
  general: ["Digital Menu & QR Ordering", "Manage your web menu settings across categories."],
  branding: ["Menu Branding", "Customize your digital menu's appearance and identity."],
  qr: ["QR Code Menu", "Generate and customize QR codes for your digital menu."],
  layout: ["Menu Layout", "Organize how your menu is displayed to customers."],
  self: ["Self Ordering Settings", "Configure customer self ordering experience."],
  table: ["Table Ordering & Payment", "Configure table ordering and payment settings."],
  guest: ["Guest Experience", "Customise the customer experience on your digital menu."],
  schedule: ["Menu Schedule", "Set menu availability and special timings."],
  seo: ["SEO & Sharing", "Optimize your menu for search and social sharing."],
  analytics: ["Analytics & Tracking", "Track menu visits, item clicks and QR scans."],
};

/* ───────────────────────── 8. Schedule ───────────────────────── */
export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
