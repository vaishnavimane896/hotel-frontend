/** Shared bits for the customer-dashboard page headers (PageHero). */
export { default as HERO_PHOTO } from "@/assets/hero-menu.jpg";

/** Button classes per header tone. Pass to <Button>/<Link> together with `buttonVariants()` so they win the merge. */
export const heroBtn = {
  /** light card header (Dashboard, Notifications) */
  primary: "h-10 gap-2 rounded-xl bg-primary px-5 text-[13px] font-bold text-primary-foreground shadow-md shadow-primary/25 hover:bg-primary/90",
  ghost: "h-10 gap-2 rounded-xl border-border bg-card px-4 text-[13px] font-semibold text-foreground hover:bg-accent hover:text-accent-foreground",
  /** dark banner header (Menu) */
  darkPrimary: "h-10 gap-2 rounded-xl bg-primary px-5 text-[13px] font-bold text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90",
  darkGhost: "h-10 gap-2 rounded-xl px-4 text-[13px] font-semibold text-white ring-1 ring-white/30 hover:bg-white/10 hover:text-white",
};
