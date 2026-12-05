import { page } from "./lazy";

/** Public website — served from the site root ( / ). Every page is code-split. */
export const publicRoutes = [
  {
    path: "/",
    element: page(() => import("@/components/layout/public/PublicLayout")),
    children: [
      { index: true, element: page(() => import("@/pages/public/HomePage")) },
      { path: "menu", element: page(() => import("@/pages/public/MenuPage")) },
      { path: "events", element: page(() => import("@/pages/public/EventsPage")) },
      { path: "services", element: page(() => import("@/pages/public/ServicesPage")) },
      { path: "about", element: page(() => import("@/pages/public/AboutPage")) },
      { path: "contact", element: page(() => import("@/pages/public/ContactPage")) },
    ],
  },
];
