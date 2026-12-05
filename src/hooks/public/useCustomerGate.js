import { useCallback, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useAuthStore from "@/stores/authStore";
import { AUTH_PATHS } from "@/routes/paths";

/**
 * Login gate for the public website. `requireLogin(message)` returns true for a signed-in visitor.
 * Otherwise it sends them to /login (remembering the page, so they come back after signing in) and returns false.
 * Callers just do: `if (!requireLogin("Sign in to ...")) return;`
 *
 * The returned function is stable (state lives in refs) so it is safe inside effect/callback dependencies.
 */
export default function useCustomerGate() {
  const status = useAuthStore((s) => s.status);
  const navigate = useNavigate();
  const location = useLocation();

  const ref = useRef({});
  useEffect(() => { ref.current = { status, navigate, location }; });
  const lastRedirect = useRef(0);

  const requireLogin = useCallback((message = "Please sign in to continue.") => {
    const { status: st, navigate: go, location: loc } = ref.current;
    if (st === "authenticated") return true;
    if (st === "loading") return false; // session still being restored: do nothing yet
    const now = Date.now();
    if (now - lastRedirect.current > 800) {
      // one redirect even if a click triggers several gated actions (e.g. add to cart, then open checkout)
      lastRedirect.current = now;
      go(AUTH_PATHS.login, { state: { from: loc.pathname + loc.search, notice: message } });
    }
    return false;
  }, []);

  return { loggedIn: status === "authenticated", requireLogin };
}
