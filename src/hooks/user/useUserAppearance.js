import { useEffect } from "react";
import { useAccountStore } from "@/context/user/userAccountStore";
import { ACCENTS } from "@/data/user/userSettingsData";

const STYLE_ID = "user-accent-style";

/**
 * Applies the saved Appearance settings to the customer area:
 *  - accent colour → overrides --primary / --ring / --brand / sidebar tokens
 *  - theme → toggles `.dark` on <html> and on the layout wrapper (`System` follows the OS)
 * `.user-theme.user-theme` out-ranks the global `:root` tokens in index.css, so no !important is needed.
 */
export default function useUserAppearance() {
  const accent = useAccountStore((s) => s.appearance.accent);
  const theme = useAccountStore((s) => s.appearance.theme);

  useEffect(() => {
    const hex = (ACCENTS.find((a) => a.id === accent) ?? ACCENTS[0]).hex;
    let tag = document.getElementById(STYLE_ID);
    if (!tag) {
      tag = document.createElement("style");
      tag.id = STYLE_ID;
      document.head.appendChild(tag);
    }
    tag.textContent = `.user-theme.user-theme{--primary:${hex};--ring:${hex};--brand:${hex};--sidebar-primary:${hex};--sidebar-ring:${hex}}`;
    return () => tag.remove();
  }, [accent]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && mq.matches);
      document.documentElement.classList.toggle("dark", dark);
      document.querySelectorAll(".user-theme").forEach((n) => n.classList.toggle("dark", dark));
    };
    apply();
    mq.addEventListener("change", apply);
    return () => {
      mq.removeEventListener("change", apply);
      document.documentElement.classList.remove("dark");
      document.querySelectorAll(".user-theme").forEach((n) => n.classList.remove("dark"));
    };
  }, [theme]);
}
