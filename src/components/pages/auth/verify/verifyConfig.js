/** Shared enter/exit animation for every verification card. */
export const CARD_MOTION = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

export const PRIMARY_BTN_CLASS =
  "w-full max-w-xs mx-auto bg-primary hover:bg-primary/90 text-white rounded-[8px] h-11 font-mono text-[12px] font-semibold tracking-wider uppercase transition-colors";

export const BRAND_FEATURES = [
  {
    title: "Identity & Domain Security",
    text: "Ensures email authenticity and protects your SaaS account configuration.",
  },
  {
    title: "Instant Onboarding",
    text: "Once verified, access all enterprise features and store profile setups.",
  },
];
