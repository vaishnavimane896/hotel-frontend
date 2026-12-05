import { useEffect } from "react";
import { BrowserRouter, useLocation, useRoutes } from "react-router-dom";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import NotFound from "@/pages/NotFound";
import { publicRoutes } from "./publicRoutes";
import { authRoutes } from "./authRoutes";
import { ownerRoutes } from "./ownerRoutes";
import { userRoutes } from "./userRoutes";
import { page } from "./lazy";

const TITLES = [
  ["/menu", "Menu"], ["/events", "Events"], ["/services", "Services"], ["/about", "About us"], ["/contact", "Contact"],
  ["/login", "Sign in"], ["/signup", "Create account"], ["/register", "Register your restaurant"],
  ["/forgot-password", "Forgot password"], ["/reset-password", "Reset password"], ["/verify-email", "Verify email"],
  ["/dashboard/owner", "Owner dashboard"], ["/dashboard/user", "My dashboard"],
];
const BASE = "DineFlow Bistro";

/** Sets the tab title from the URL (pages with their own title, like 404, set it themselves). */
function RouteTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname === "/") { document.title = `${BASE} | Reserve a table, order online, discover events`; return; }
    const hit = TITLES.filter(([p]) => pathname === p || pathname.startsWith(`${p}/`)).sort((a, b) => b[0].length - a[0].length)[0];
    if (hit) document.title = `${hit[1]} | ${BASE}`;
  }, [pathname]);
  return null;
}

const devRoutes = import.meta.env.DEV ? [{ path: "/dev", element: page(() => import("@/pages/DevLauncher")) }] : []; // never shipped to production

function AppRoutes() {
  return useRoutes([
    ...publicRoutes, // /
    ...authRoutes, // /login, /register …
    ...ownerRoutes, // /dashboard/owner/*
    ...userRoutes, // /dashboard/user/*
    ...devRoutes,
    { path: "*", element: <NotFound /> },
  ]);
}

export default function AppRouter() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <RouteTitle />
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  );
}
