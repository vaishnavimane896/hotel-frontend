/**
 * Auth API hooks: register, login, signup, logout, profile and password management.
 * Backend contract (see backend API_GUIDE): every success body is { success, data }, which lib/api.js unwraps.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { api, getErrorMessage, getFieldErrors } from "@/lib/api";
import useAuthStore from "@/stores/authStore";
import { AUTH_PATHS, OWNER_BASE, homePathForRole } from "@/routes/paths";

export const authKeys = { me: ["auth", "me"] };

// Re-exported so pages only import from one place.
export { getErrorMessage, getFieldErrors };
/** @deprecated kept for older imports */
export const getApiError = getErrorMessage;

/** { user, restaurant } of the signed-in account. */
export function useMe() {
  const status = useAuthStore((s) => s.status);
  return useQuery({
    queryKey: authKeys.me,
    queryFn: () => api.get("/auth/me"),
    enabled: status === "authenticated",
    staleTime: 5 * 60 * 1000,
  });
}

/** Shared success handler: store the session, then go to `from` (if the guard sent us here) or the role's home. */
function useSessionStarter() {
  const setSession = useAuthStore((s) => s.setSession);
  const qc = useQueryClient();
  const navigate = useNavigate();
  return (data, from) => {
    qc.clear();
    setSession(data);
    const fallback = homePathForRole(data.user?.role);
    const isOwnerSide = data.user?.role !== "customer";
    // Owners/staff only return to the owner area; customers may return to any public page they came from.
    const allowed = from && (isOwnerSide ? from.startsWith(fallback) : !from.startsWith(OWNER_BASE) && !Object.values(AUTH_PATHS).some((p) => from.startsWith(p)));
    const target = allowed ? from : fallback;
    navigate(target, { replace: true });
  };
}

/** Owner registration (creates the owner + restaurant). Does not navigate: the wizard shows its own success step. */
export function useRegisterOwner() {
  const setSession = useAuthStore((s) => s.setSession);
  return useMutation({
    mutationFn: (data) => api.post("/auth/register", data),
    onSuccess: (data) => setSession(data),
  });
}

/** Customer sign-up from the public website. */
export function useSignupCustomer(from) {
  const start = useSessionStarter();
  return useMutation({
    mutationFn: (data) => api.post("/auth/signup", data),
    onSuccess: (data) => start(data, from),
  });
}

/** Login for owners, staff and customers. Pass `from` to return to the page that required login. */
export function useLogin(from) {
  const start = useSessionStarter();
  return useMutation({
    mutationFn: ({ email, password, remember = true }) => api.post("/auth/login", { email, password, remember }),
    onSuccess: (data) => start(data, from),
  });
}

export function useLogout() {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  return useMutation({
    mutationFn: logout,
    onSettled: () => navigate(AUTH_PATHS.login, { replace: true }),
  });
}

export const useForgotPassword = () => useMutation({ mutationFn: (data) => api.post("/auth/forgot-password", data) });
export const useResetPassword = () => useMutation({ mutationFn: (data) => api.post("/auth/reset-password", data) });
export const useVerifyEmail = () => useMutation({ mutationFn: (token) => api.post("/auth/verify-email", { token }) });
export const useResendVerification = () => useMutation({ mutationFn: () => api.post("/auth/resend-verification") });

/** PATCH /auth/me answers { user } */
export function useUpdateProfile() {
  const qc = useQueryClient();
  const updateUser = useAuthStore((s) => s.updateUser);
  return useMutation({
    mutationFn: (data) => api.patch("/auth/me", data),
    onSuccess: ({ user }) => {
      updateUser(user);
      qc.setQueryData(authKeys.me, (old) => (old ? { ...old, user } : old));
    },
  });
}

/** The server revokes every session on a password change, so sign out locally too. */
export function useChangePassword() {
  const clearSession = useAuthStore((s) => s.clearSession);
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (data) => api.post("/auth/change-password", data),
    onSuccess: () => {
      clearSession();
      navigate(AUTH_PATHS.login, { replace: true });
    },
  });
}
