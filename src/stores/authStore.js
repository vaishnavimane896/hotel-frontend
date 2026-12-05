/**
 * Zustand auth store: the logged-in user, their restaurant and the session status.
 *
 * - The access token is stored in localStorage (lib/api.js); the refresh token is an httpOnly cookie.
 * - `user` / `restaurant` are cached in localStorage only so the UI can paint instantly; they are
 *   never trusted for access: `status` stays "loading" until the server confirms the session
 *   (GET /auth/me with the stored token, or /auth/refresh through the cookie).
 *
 * status: "loading" (checking the refresh cookie) | "authenticated" | "anonymous"
 */
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api, clearAccessToken, getAccessToken, refreshSession, setAccessToken, setSessionExpiredHandler } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { useAccountStore } from "@/context/user/userAccountStore";
import { useUserStore } from "@/context/user/userDashboardStore";

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      restaurant: null,
      status: "loading",

      /** Called after login / register / signup / refresh. */
      setSession: ({ user, restaurant, accessToken }) => {
        setAccessToken(accessToken);
        useAccountStore.getState().hydrateFromUser(user);
        set({ user, restaurant: restaurant ?? get().restaurant ?? null, status: "authenticated" });
      },

      updateUser: (patch) => { useAccountStore.getState().hydrateFromUser(patch); set((s) => ({ user: s.user ? { ...s.user, ...patch } : s.user })); },
      updateRestaurant: (patch) => set((s) => ({ restaurant: s.restaurant ? { ...s.restaurant, ...patch } : s.restaurant })),

      clearSession: () => {
        clearAccessToken();
        queryClient.clear();
        // Nothing of this customer may stay behind for the next person using the same browser.
        useAccountStore.getState().resetForLogout?.();
        useUserStore.getState().resetForLogout?.();
        set({ user: null, restaurant: null, status: "anonymous" });
      },

      logout: async () => {
        try {
          await api.post("/auth/logout");
        } catch {
          /* still sign out locally */
        }
        get().clearSession();
      },

      /** Restores the session from the httpOnly refresh cookie. Runs once on app start. */
      hydrateSession: async () => {
        // Brand-new visitor (no stored token, no remembered user): nothing to restore, so skip the refresh call.
        if (!getAccessToken() && !get().user) {
          set({ status: "anonymous" });
          return false;
        }
        try {
          if (getAccessToken()) {
            try {
              const { user, restaurant } = await api.get("/auth/me"); // interceptor refreshes once if the token has just expired
              get().setSession({ user, restaurant, accessToken: getAccessToken() });
              return true;
            } catch (err) {
              if (err?.response && err.response.status !== 401) throw err;
            }
          }
          const session = await refreshSession();
          get().setSession(session);
          return true;
        } catch {
          get().clearSession();
          return false;
        }
      },
    }),
    {
      name: "dineflow:auth",
      version: 2,
      partialize: (state) => ({ user: state.user, restaurant: state.restaurant }),
    },
  ),
);

// If a silent refresh fails mid-session, drop to the anonymous state; RequireAuth redirects to /login.
setSessionExpiredHandler(() => useAuthStore.getState().clearSession());

export default useAuthStore;
