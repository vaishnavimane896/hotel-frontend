import { motion } from "motion/react";
import { KIND_STYLE } from "./notifyUi";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/** One inbox row: tinted icon, title + one-line text, time, and an orange dot while unread. */
export default function NotificationRow({ n, unread, selected, onSelect, index }) {
  const { icon: Icon, cls } = KIND_STYLE[n.kind];
  return (
    <motion.li layout initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0, transition: { delay: Math.min(index, 8) * 0.04, duration: 0.28 } }} exit={{ opacity: 0, height: 0, transition: { duration: 0.18 } }}>
      <Button variant="unstyled"
        type="button" onClick={() => onSelect(n.id)} aria-current={selected ? "true" : undefined}
        className={cn(
          "relative group flex w-full items-center gap-4 rounded-2xl px-3.5 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          selected ? "bg-primary-100/70 ring-1 ring-primary/30" : unread ? "bg-primary-50 hover:bg-primary-100/60" : "hover:bg-slate-50",
        )}
      >
        <motion.span whileHover={{ scale: 1.08, rotate: -6 }} className={cn("grid size-12 shrink-0 place-items-center rounded-full", cls)}><Icon className="size-5" aria-hidden="true" /></motion.span>
        <span className="min-w-0 flex-1">
          <span className={cn("block truncate text-[15px] text-foreground", unread ? "font-extrabold" : "font-bold")}>{n.title}{unread ? <span className="sr-only"> (unread)</span> : null}</span>
          <span className="mt-0.5 block truncate text-[13px] text-slate-600">{n.body}</span>
        </span>
        <span className="flex shrink-0 items-center gap-2.5">
          <span className="whitespace-nowrap text-xs text-muted-foreground">{n.time}</span>
          <span aria-hidden="true" className={cn("size-2.5 rounded-full transition-colors", unread ? "bg-primary" : "bg-transparent")} />
        </span>
      </Button>
    </motion.li>
  );
}
