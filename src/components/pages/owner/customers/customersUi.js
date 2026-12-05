import { Crown, RefreshCw, Sparkles } from "lucide-react";

// Avatar palette
export const AVATAR_TONES = [
  "bg-primary-100 text-primary-600",
  "bg-sky-100 text-sky-600",
  "bg-violet-100 text-violet-600",
  "bg-emerald-100 text-emerald-600",
  "bg-rose-100 text-rose-600",
];

export const initialsOf = (c) =>
  `${c.firstName?.[0] ?? ""}${c.lastName?.[0] ?? ""}`.toUpperCase();

export const isVip = (customer) => customer.tags?.includes("VIP") || customer.customerType === "VIP";

export const loyaltyBadge = (c) => {
  if (isVip(c)) return { label: "VIP", class: "bg-amber-100 text-amber-700 border-amber-200" };
  if (c.customerType === "Returning") return { label: "Regular", class: "bg-blue-100 text-blue-700 border-blue-200" };
  return { label: "New", class: "bg-emerald-100 text-emerald-700 border-emerald-200" };
};

export const LOYALTY_ICONS = { VIP: Crown, Regular: RefreshCw, New: Sparkles };
