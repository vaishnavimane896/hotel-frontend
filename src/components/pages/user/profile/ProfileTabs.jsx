import { Activity, Bell, Lock, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import PersonalInfoTab from "./PersonalInfoTab";
import SecurityTab from "./SecurityTab";
import PreferencesTab from "./PreferencesTab";
import ActivityTab from "./ActivityTab";
import { Button } from "@/components/ui/button";

export const PROFILE_TABS = [
  { id: "personal", label: "Personal Info", icon: User, Panel: PersonalInfoTab },
  { id: "security", label: "Security", icon: Lock, Panel: SecurityTab },
  { id: "preferences", label: "Preferences", icon: Bell, Panel: PreferencesTab },
  { id: "activity", label: "Activity", icon: Activity, Panel: ActivityTab },
];

/** Segmented tab bar (orange pill slides between tabs) and the animated panel below it. */
export default function ProfileTabs({ value, onChange }) {
  const active = PROFILE_TABS.find((t) => t.id === value) ?? PROFILE_TABS[0];
  const Panel = active.Panel;
  return (
    <section className="rounded-3xl border border-slate-200/70 bg-card p-4 sm:p-6">
      <div role="tablist" aria-label="Profile sections" className="flex gap-1 overflow-x-auto rounded-2xl bg-slate-50 p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:inline-flex">
        {PROFILE_TABS.map((t) => {
          const on = t.id === active.id;
          return (
            <Button variant="unstyled" key={t.id} id={`ptab-${t.id}`} role="tab" aria-selected={on} aria-controls="ptab-panel" type="button" onClick={() => onChange(t.id)}
              className={cn("relative inline-flex h-11 shrink-0 items-center gap-2 rounded-xl px-5 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring", on ? "text-white" : "text-slate-700 hover:text-primary")}>
              {on ? <motion.span layoutId="profile-tab-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 rounded-xl bg-primary shadow-md shadow-primary-500/30" /> : null}
              <span className="relative inline-flex items-center gap-2"><t.icon className="size-[18px]" aria-hidden="true" />{t.label}</span>
            </Button>
          );
        })}
      </div>

      <div id="ptab-panel" role="tabpanel" aria-labelledby={`ptab-${active.id}`} className="mt-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
            <Panel />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
