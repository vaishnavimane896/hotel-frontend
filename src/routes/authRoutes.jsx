import { GuestOnly } from "./RequireAuth";
import { page } from "./lazy";
import { AUTH_PATHS } from "./paths";

/** Sign-in / sign-up flow (shared entry point for owner and customer accounts). */
export const authRoutes = [
  // /register is not guest-only: the wizard shows its own success step right after the session starts.
  { path: AUTH_PATHS.register, element: page(() => import("@/pages/auth/OwnerRegister")) },
  { path: AUTH_PATHS.signup, element: <GuestOnly>{page(() => import("@/pages/auth/CustomerSignup"))}</GuestOnly> },
  { path: AUTH_PATHS.login, element: <GuestOnly>{page(() => import("@/pages/auth/OwnerLogin"))}</GuestOnly> },
  { path: AUTH_PATHS.forgotPassword, element: <GuestOnly>{page(() => import("@/pages/auth/ForgotPassword"))}</GuestOnly> },
  { path: AUTH_PATHS.resetPassword, element: page(() => import("@/pages/auth/ResetPassword")) },
  { path: AUTH_PATHS.verifyEmail, element: page(() => import("@/pages/auth/VerifyEmail")) },
];
