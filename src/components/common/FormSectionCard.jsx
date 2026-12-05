import { motion, useReducedMotion } from "motion/react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { EASE } from "./motion";

/**
 * FormSectionCard
 * Shared "grouped panel" used inside modals/sheets to cluster related
 * fields. Built on the shared-ui <Card> so modals match the cards used on the pages.
 *
 * Props:
 * - icon: lucide icon component shown next to the label (optional)
 * - label: uppercase small-caps section title (optional)
 * - children: form fields / content
 * - className: extra classes merged onto the panel
 * - accentColor: hex color (optional) → tints icon + left border
 */
export default function FormSectionCard({
  icon: Icon,
  label,
  children,
  className = "",
  accentColor,
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
    >
    <Card
      className={cn("gap-3 p-4 shadow-none", accentColor && "border-l-[3px]", className)}
      style={accentColor ? { borderLeftColor: accentColor } : undefined}
    >
      {label && (
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          {Icon && (
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Icon className="h-3 w-3" style={accentColor ? { color: accentColor } : undefined} />
            </span>
          )}{" "}
          {label}
        </span>
      )}
      {children}
    </Card>
    </motion.div>
  );
}
