/**
 * Route guard.
 *  - waits while the refresh cookie is being checked (status "loading")
 *  - sends anonymous visitors to /login and remembers where they were going
 *  - `roles` limits a section to certain accounts; a customer opening the owner dashboard (or vice versa)
 *    is sent to their own home instead.
 */
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Loader2 } from "lucide-react";
import useAuthStore from "@/stores/authStore";
import { AUTH_PATHS, homePathForRole } from "./paths";

export function FullScreenLoader() {
  return (
    <div className="grid h-dvh w-full place-items-center bg-background text-muted-foreground" role="status" aria-live="polite">
      <Loader2 className="h-6 w-6 animate-spin" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export default function RequireAuth({ roles, children }) {
  const status = useAuthStore((s) => s.status);
  const role = useAuthStore((s) => s.user?.role);
  const location = useLocation();

  if (status === "loading") return <FullScreenLoader />;
  if (status !== "authenticated") {
    const from = location.pathname + location.search;
    return <Navigate to={AUTH_PATHS.login} state={{ from }} replace />;
  }
  if (roles && !roles.includes(role)) return <Navigate to={homePathForRole(role)} replace />;
  return children ?? <Outlet />;
}

/** For /login, /register ...: signed-in people go straight to their dashboard. */
export function GuestOnly({ children }) {
  const status = useAuthStore((s) => s.status);
  const role = useAuthStore((s) => s.user?.role);
  if (status === "loading") return <FullScreenLoader />;
  if (status === "authenticated") return <Navigate to={homePathForRole(role)} replace />;
  return children;
}
