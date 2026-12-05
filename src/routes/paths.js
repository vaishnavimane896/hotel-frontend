/**
 * Single source of truth for every URL in the app.
 * Never hard-code a path string in a component — import it from here.
 *
 *   PUBLIC  →  /                    (marketing site: home, menu, events …)
 *   OWNER   →  /dashboard/owner     (admin / restaurant-owner dashboard)
 *   USER    →  /dashboard/user      (logged-in customer area)
 *   AUTH    →  /login, /register …
 */

/* ------------------------------ Public site ------------------------------ */
export const PUBLIC_BASE = "/";
export const PUBLIC_PATHS = {
  home: PUBLIC_BASE,
  menu: "/menu",
  events: "/events",
  services: "/services",
  about: "/about",
  contact: "/contact",
};

/* ------------------------- Owner (admin) dashboard ----------------------- */
export const OWNER_BASE = "/dashboard/owner";
const owner = (sub) => `${OWNER_BASE}/${sub}`;
export const OWNER_PATHS = {
  overview: OWNER_BASE,
  orders: owner("orders"),
  tables: owner("tables"),
  bookings: owner("bookings"),
  events: owner("events"),
  eventRequests: owner("event-requests"),
  menu: owner("menu"),
  digitalMenu: owner("digital-menu"),
  inventory: owner("inventory"),
  customers: owner("customers"),
  staff: owner("staff"),
  profile: owner("profile"),
  settings: owner("settings"),
};

/* ----------------------------- User dashboard ---------------------------- */
export const USER_BASE = "/dashboard/user";
const user = (sub) => `${USER_BASE}/${sub}`;
export const USER_PATHS = {
  home: USER_BASE,
  menu: user("menu"),
  profile: user("profile"),
  notifications: user("notifications"),
  payments: user("payments"),
  settings: user("settings"),
  orders: user("orders"),
  bookings: user("bookings"),
  events: user("events"),
  wishlist: user("wishlist"),
};

/* --------------------------------- Auth ---------------------------------- */
export const AUTH_PATHS = {
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  verifyEmail: "/verify-email",
  signup: "/signup",
};

/** Where each kind of account lands after signing in. */
export const homePathForRole = (role) => (role === "customer" ? USER_BASE : OWNER_BASE);
