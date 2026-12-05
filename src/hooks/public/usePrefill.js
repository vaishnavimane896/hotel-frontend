import useAuthStore from "@/stores/authStore";
import { usePersistentCollection } from "@/lib/usePersistentCollection";

const lastTenDigits = (value = "") => String(value).replace(/\D/g, "").slice(-10);

/**
 * Contact details for booking / checkout forms, taken from the signed-in account.
 * Details the customer typed in an earlier booking (stored per account) fill the gaps, e.g. a delivery address.
 * Only real account data is used, never the demo profile of the customer dashboard.
 */
export default function usePrefill() {
  const user = useAuthStore((s) => s.user);
  const [saved] = usePersistentCollection("user-profile", {});
  const accountName = user ? [user.firstName, user.lastName].filter(Boolean).join(" ").trim() || user.displayName || "" : "";
  return {
    name: accountName || saved.name || "",
    phone: lastTenDigits(user?.phone) || lastTenDigits(saved.phone),
    email: user?.email || saved.email || "",
    address: saved.address || "",
  };
}
