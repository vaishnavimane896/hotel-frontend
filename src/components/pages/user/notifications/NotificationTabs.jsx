import { Bell } from "lucide-react";
import { motion } from "motion/react";
import { Switch } from "@/components/ui/switch";
import { CATEGORY_ICONS } from "./notifyUi";
import { NOTIFICATION_CATEGORIES } from "@/data/user/userNotificationsData";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

/** Pill tabs "All (12) · Orders (4) …" with a sliding orange pill, plus an "Unread only" switch. */
export default function NotificationTabs({ value, onChange, counts, unreadOnly, onUnreadOnly }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div role="tablist" aria-label="Notification categories" className="flex min-w-0 max-w-full gap-3 overflow-x-auto px-0.5 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {NOTIFICATION_CATEGORIES.map((c) => {
          const Icon = c.id === "all" ? Bell : CATEGORY_ICONS[c.icon];
          const on = value === c.id;
          return (
            <Button variant="unstyled"
              key={c.id} id={`ntab-${c.id}`} role="tab" aria-selected={on} type="button" onClick={() => onChange(c.id)}
              className={cn("relative inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring", on ? "text-white" : "bg-card text-slate-700 shadow-[0_1px_6px_rgba(120,60,10,0.1)] hover:text-primary")}
            >
              {on ? <motion.span layoutId="notif-tab-pill" className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary-500/30" transition={{ type: "spring", stiffness: 420, damping: 34 }} /> : null}
              <span className="relative inline-flex items-center gap-2"><Icon className="size-4" />{c.label} ({counts[c.id]})</span>
            </Button>
          );
        })}
      </div>
      <Label className="cursor-pointer gap-2.5 text-[13px] leading-normal font-semibold text-slate-700">
        Unread only
        <Switch checked={unreadOnly} onCheckedChange={onUnreadOnly} aria-label="Show unread notifications only" />
      </Label>
    </div>
  );
}
