import {
  Settings,
  Shield,
  User,
} from "lucide-react";

export const TABS = [
  { id: "personal", label: "Personal Information", icon: User },
  { id: "account", label: "Account Settings", icon: Settings },
  { id: "security", label: "Security", icon: Shield },
];

export const personalFromUser = (u) => ({
  firstName: u?.firstName || "",
  lastName: u?.lastName || "",
  displayName: u?.displayName || "",
  email: u?.email || "",
  phone: u?.phone || "",
  location: u?.location || "",
  dob: u?.dob || "",
  gender: u?.gender || "",
  language: u?.language || "",
  timezone: u?.timezone || "",
});

export const BUSINESS_FIELDS = ["name", "type", "phone", "email", "website", "address", "city", "state", "country", "pincode", "gst", "fssai"];

export const businessFromRestaurant = (r) => Object.fromEntries(BUSINESS_FIELDS.map((k) => [k, r?.[k] || ""]));

export const formatDate = (value) => {
  const d = value ? new Date(value) : null;
  return d && !Number.isNaN(d.getTime()) ? d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
};

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PHONE_RE = /^[+()\d\s-]{7,20}$/;

export function validatePersonal(v) {
  const e = {};
  if (!v.firstName?.trim()) e.firstName = "First name is required";
  if (v.phone && !PHONE_RE.test(v.phone)) e.phone = "Enter a valid phone number";
  return e;
}

export function validateBusiness(v) {
  const e = {};
  if (!v.name?.trim()) e.name = "Restaurant name is required";
  if (v.email && !EMAIL_RE.test(v.email)) e.email = "Enter a valid email address";
  if (v.phone && !PHONE_RE.test(v.phone)) e.phone = "Enter a valid phone number";
  if (v.pincode && !/^\d{4,10}$/.test(v.pincode)) e.pincode = "Enter a valid pincode";
  return e;
}
