import { motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/* ---------- surfaces ---------- */
// Same surface as the shared <DesignCard>: shadcn Card, orange hairline, soft orange shadow.
export const panelCls =
  "relative gap-0 overflow-hidden rounded-3xl border border-primary-100/80 bg-card py-0 ring-0 shadow-[0_1px_2px_rgba(28,25,23,0.04),0_16px_36px_-22px_rgba(45,91,255,0.35)] dark:border-slate-800 dark:bg-slate-900";

export function Panel({ className = "", children, ...rest }) {
  return (
    <Card className={cn(panelCls, className)} {...rest}>
      {children}
    </Card>
  );
}

/**
 * PanelHeader — numbered header (01, 02 …) with peach wash and round icon badge.
 * Numbers are auto-counted inside a `.sec-scope` wrapper (see StaffModule).
 * Pass `index={false}` to hide the number chip.
 */
export function PanelHeader({ icon: Icon, title, subtitle, right, index = true, art = "full" }) {
  // art: "full" (default) | "small" (compact badge) | "none" (no symbol)
  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-br from-primary-50 via-primary-50/40 to-transparent dark:from-primary-500/10" />
      <div aria-hidden className="pointer-events-none absolute -right-10 -top-14 h-44 w-44 rounded-full bg-primary-200/30 blur-2xl" />
      {Icon && art === "small" && (
        <div aria-hidden className={cn("pointer-events-none absolute top-4 hidden h-12 w-16 sm:block", right ? "right-44" : "right-5")}>
          <span className="absolute right-0 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary-200/70 to-amber-100/60"><Icon className="h-6 w-6 text-primary" strokeWidth={1.6} /></span>
          <span className="absolute left-1 top-6 h-2 w-2 rounded-full bg-primary-300/60" />
          <span className="absolute left-5 top-0 h-1.5 w-1.5 rounded-full bg-amber-300/80" />
        </div>
      )}
      {Icon && art === "full" && (
        <div aria-hidden className={cn("pointer-events-none absolute top-3 hidden h-20 w-28 sm:block", right ? "right-40" : "right-6")}>
          <motion.span
            className="absolute right-0 top-0 h-20 w-20 rounded-full bg-gradient-to-br from-primary-200/70 to-amber-100/60"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
          <motion.span className="absolute left-2 top-9 h-3 w-3 rounded-full bg-primary-300/60" animate={{ y: [0, -4, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }} />
          <motion.span className="absolute left-9 top-0.5 h-2 w-2 rounded-full bg-amber-300/80" animate={{ y: [0, 3, 0] }} transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }} />
          <Icon className="absolute right-4 top-4 h-12 w-12 text-primary drop-shadow-sm" strokeWidth={1.5} />
        </div>
      )}
      <div className="relative flex flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          {index && (
            <span className="sec-index flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary-200 bg-card text-lg font-extrabold text-primary shadow-sm" />
          )}
          <div className="min-w-0">
            <h3 className="text-base font-extrabold leading-tight text-foreground dark:text-slate-100">{title}</h3>
            {subtitle && <p className="mt-0.5 max-w-md text-xs text-muted-foreground dark:text-slate-400">{subtitle}</p>}
          </div>
        </div>
        {right && <div className="relative z-10 shrink-0">{right}</div>}
      </div>
    </>
  );
}
