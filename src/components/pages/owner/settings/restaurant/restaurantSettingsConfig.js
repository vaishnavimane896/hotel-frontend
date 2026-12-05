import {
  Building,
  Calendar,
  Clock,
  MapPin,
  Store,
} from "lucide-react";

export const FORM_FIELDS = ["name", "tagline", "cuisineType", "phone", "email", "address", "city", "state", "country", "pincode", "openingTime", "closingTime", "logo"];

export const fromRestaurant = (r) => Object.fromEntries(FORM_FIELDS.map((k) => [k, r?.[k] || ""]));

export const navTabs = [
  { id: "identity", label: "Store Identity", icon: Store },
  { id: "branding", label: "Visual Branding", icon: Building },
  { id: "location", label: "Location & Contact", icon: MapPin },
  { id: "timeslots", label: "Order Timeslots", icon: Calendar },
  { id: "operating-hours", label: "Operating Schedule", icon: Clock },
];
