import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { VerifyIconCircle } from "./VerifyIconCircle";
import { CARD_MOTION, PRIMARY_BTN_CLASS } from "./verifyConfig";

/**
 * Shared card for the success / expired / invalid screens:
 * icon, title, description and a single action button.
 */
export function VerifyResultCard({ icon, iconClassName, title, description, onAction, children }) {
  return (
    <motion.div
      {...CARD_MOTION}
      className="bg-card border border-[#e2e8f0] rounded-[8px] p-[32px] text-center space-y-6 shadow-xl shadow-slate-200/60"
    >
      <VerifyIconCircle icon={icon} className={iconClassName} />

      <div className="space-y-2">
        <h2 className="text-[32px] font-normal leading-[1.1] text-[#0f172a]">{title}</h2>
        <p className="text-[#64748b] text-[16px] leading-[1.6] max-w-sm mx-auto">{description}</p>
      </div>

      <Button onClick={onAction} className={PRIMARY_BTN_CLASS}>
        {children}
      </Button>
    </motion.div>
  );
}
