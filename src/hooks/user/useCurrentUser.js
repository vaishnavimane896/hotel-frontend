import { useAccountStore } from "@/context/user/userAccountStore";
import useAuthStore from "@/stores/authStore";

const initialsOf = (name) => name.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("").toUpperCase();

/** The signed-in customer, read from the saved profile so edits in Settings/Profile show up everywhere (topbar, hero, invoices). */
export default function useCurrentUser() {
  const profile = useAccountStore((s) => s.profile);
  const authUser = useAuthStore((s) => s.user);
  const authName = authUser ? [authUser.firstName, authUser.lastName].filter(Boolean).join(" ") : "";
  const name = authName || profile.fullName?.trim() || "Customer";
  return {
    name,
    firstName: name.split(" ")[0],
    email: authUser?.email || profile.email || "",
    avatar: profile.avatar || "",
    initials: initialsOf(name),
    points: 0,
  };
}
