/**
 * Notification categories for /dashboard/user/notifications. The notifications themselves are built from the
 * customer's real orders and bookings (hooks/user/useUserFeed.js).
 */

export const NOTIFICATION_CATEGORIES = [
  { id: "all", label: "All", filterLabel: "All Notifications", icon: "grid" },
  { id: "orders", label: "Orders", filterLabel: "Order Updates", icon: "orders" },
  { id: "payments", label: "Payments", filterLabel: "Payment Updates", icon: "payments" },
  { id: "offers", label: "Offers", filterLabel: "Offers & Promotions", icon: "offers" },
  { id: "system", label: "System", filterLabel: "System Updates", icon: "system" },
];

export const NOTIFICATION_GROUPS = ["Today", "Yesterday", "This week", "Earlier"];
