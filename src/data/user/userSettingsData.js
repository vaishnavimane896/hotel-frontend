/** Static options + defaults for /dashboard/user/settings. */

export const SETTINGS_SECTIONS = [
  { id: "account", label: "Account Preferences", icon: "user" },
  { id: "security", label: "Security", icon: "lock" },
  { id: "notifications", label: "Notifications", icon: "bell" },
  { id: "privacy", label: "Privacy", icon: "shield" },
  { id: "appearance", label: "Appearance", icon: "palette" },
  { id: "language", label: "Language", icon: "globe" },
  { id: "delete", label: "Delete Account", icon: "trash", danger: true },
];

export const DEFAULT_PROFILE = {
  fullName: "",
  email: "",
  emailVerified: false,
  phone: "",
  phoneVerified: false,
  dob: "",
  gender: "",
  location: "",
  avatar: "",
  memberSince: "",
  accountType: "Customer",
};

export const LOCATIONS = ["Pune, Maharashtra", "Mumbai, Maharashtra", "Nashik, Maharashtra", "Bengaluru, Karnataka", "Delhi, NCR", "Hyderabad, Telangana"];

export const NOTIFICATION_PREFS = [
  { id: "orders", label: "Order Updates", hint: "Order confirmations, status updates and delivery alerts.", icon: "box" },
  { id: "payments", label: "Payment Updates", hint: "Payment confirmations and refund alerts.", icon: "card" },
  { id: "offers", label: "Offers & Promotions", hint: "Special offers, discounts and new menu items.", icon: "tag" },
  { id: "bookings", label: "Table Bookings", hint: "Booking confirmations and reminders.", icon: "calendar" },
  { id: "system", label: "System Updates", hint: "Important announcements and new features.", icon: "cog" },
];
export const DEFAULT_NOTIFICATIONS = { orders: true, payments: true, offers: true, bookings: false, system: true };

export const PRIVACY_PREFS = [
  { id: "recommendations", label: "Allow data for better recommendations", hint: "Helps us show you personalized menu items and offers.", icon: "sparkle" },
  { id: "location", label: "Share location for nearby restaurants", hint: "Used to show nearby restaurants and better suggestions.", icon: "pin" },
];
export const DEFAULT_PRIVACY = { recommendations: true, location: true };

export const THEMES = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
  { id: "system", label: "System" },
];

/** Accent colours. `hex` becomes --primary; `ring` the focus ring. */
export const ACCENTS = [
  { id: "blue", label: "Blue", hex: "#2d5bff" },
  { id: "orange", label: "Orange", hex: "#ff6b00" },
  { id: "cyan", label: "Cyan", hex: "#00b8e6" },
  { id: "teal", label: "Teal", hex: "#14a79d" },
  { id: "purple", label: "Purple", hex: "#7c3aed" },
  { id: "pink", label: "Pink", hex: "#ec4899" },
];
export const DEFAULT_APPEARANCE = { theme: "light", accent: "blue" };

export const LANGUAGES = ["English (English)", "हिन्दी (Hindi)", "मराठी (Marathi)", "ગુજરાતી (Gujarati)"];
export const REGIONS = ["India (IN)", "United Arab Emirates (AE)", "United States (US)", "United Kingdom (GB)"];
export const DEFAULT_LANGUAGE = { language: "English (English)", region: "India (IN)" };
