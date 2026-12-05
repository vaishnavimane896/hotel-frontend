import {
  Boxes,
  CupSoda,
  Droplets,
  Leaf,
  Package,
  Shapes,
} from "lucide-react";

export const CATEGORY_ICONS = {
  all: Boxes,
  ingredients: Leaf,
  beverages: CupSoda,
  packaging: Package,
  condiments: Droplets,
  other: Shapes,
};

export const calculateStatus = (stock, reorderLevel) => {
  if (stock <= 0) return "Out of Stock";
  if (stock <= reorderLevel) return "Low Stock";
  return "In Stock";
};

export const statusBadge = (status) => {
  if (status === "In Stock") return "bg-emerald-100 text-emerald-700 border-emerald-200";
  if (status === "Low Stock") return "bg-amber-100 text-amber-700 border-amber-200";
  return "bg-rose-100 text-rose-700 border-rose-200";
};

export const statusDot = (status) => {
  if (status === "In Stock") return "bg-emerald-500";
  if (status === "Low Stock") return "bg-amber-500";
  return "bg-rose-500";
};
