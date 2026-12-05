import { PUBLIC_BASE, PUBLIC_PATHS } from "@/routes/paths";

export { PUBLIC_BASE };
export const PUBLIC_MENU = PUBLIC_PATHS.menu;
export const PUBLIC_EVENTS = PUBLIC_PATHS.events;
export const PUBLIC_SERVICES = PUBLIC_PATHS.services;
export const PUBLIC_ABOUT = PUBLIC_PATHS.about;
export const PUBLIC_CONTACT = PUBLIC_PATHS.contact;

export const PUBLIC_NAV_LINKS = [
  { label: "Home", to: PUBLIC_BASE, end: true },
  { label: "Menu", to: PUBLIC_MENU },
  { label: "Events", to: PUBLIC_EVENTS },
  { label: "About", to: PUBLIC_ABOUT },
  { label: "Contact", to: PUBLIC_CONTACT },
];

/** Restaurant details come from useBusiness() (hooks/public/useBusiness.js). */
export { BUSINESS, telHref } from "@/hooks/public/useBusiness";
