import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** Plain page header: small breadcrumb, big title with an orange accent word, subtitle and right-aligned actions. */
export default function PageHeader({ crumb, title, accent, subtitle, actions, className }) {
  return (
    <header className={cn("flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-slate-200/70 pb-4", className)}>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="min-w-0">
        {crumb ? <p className="text-[13px] font-medium text-muted-foreground">{crumb}</p> : null}
        <h1 className="text-[1.7rem] font-extrabold leading-tight tracking-tight text-foreground sm:text-[2rem]">
          {title}{accent ? <> <span className="text-primary">{accent}</span></> : null}
        </h1>
        {subtitle ? <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p> : null}
      </motion.div>
      {actions ? <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.08 }} className="flex flex-wrap items-center gap-2.5">{actions}</motion.div> : null}
    </header>
  );
}
