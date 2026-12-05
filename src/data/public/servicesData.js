import { img, IMG } from "../images";
import { PUBLIC_BASE, PUBLIC_MENU } from "./publicNav";

export const SERVICES_HERO_IMAGE = img(IMG.dining, 1600);

/** Icon names resolve through components/pages/public/services/servicesIcons.js */
export const SERVICES_HERO_LINKS = [
  { icon: "Utensils", title: "Dine-In", sub: "Reserve a table", to: `${PUBLIC_BASE}#book-table` },
  { icon: "ShoppingBag", title: "Pickup", sub: "Order ahead online", to: PUBLIC_MENU },
  { icon: "Bike", title: "Delivery", sub: "Order for your door", to: PUBLIC_MENU },
];

/** Only what the system really supports: table reservations and online orders (dine-in, pickup, delivery). */
export const CORE_SERVICES = [
  { id: "dine-in", icon: "Utensils", title: "Dine-In",
    desc: "Reserve a table, or order from your table and the kitchen gets it straight away.",
    points: ["Book a table online", "Order from the menu at your table", "Pay at the table"],
    cta: "Reserve a Table", to: `${PUBLIC_BASE}#book-table`, image: img(IMG.interior2, 700) },
  { id: "takeaway", icon: "ShoppingBag", title: "Pickup",
    desc: "Order ahead and collect it at the counter.",
    points: ["Browse dishes and prices", "Get a pickup token", "Pay at the counter"],
    cta: "Browse the Menu", to: PUBLIC_MENU, image: img(IMG.spread, 700) },
  { id: "delivery", icon: "Bike", title: "Delivery",
    desc: "Have your order brought to your address.",
    points: ["Track your order live", "Cancel while it is still new", "Pay on delivery"],
    cta: "Order Now", to: PUBLIC_MENU, image: img(IMG.pasta, 700) },
];
