import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Globe, Lock, Palette, Shield, Trash2, User, Bell } from "lucide-react";
import { SETTINGS_SECTIONS } from "@/data/user/userSettingsData";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ICONS = { user: User, lock: Lock, bell: Bell, shield: Shield, palette: Palette, globe: Globe, trash: Trash2 };

/** Section index. Clicking scrolls to the card; the active item follows the scroll position. */
export default function SettingsNav() {
  const [active, setActive] = useState("account");

  useEffect(() => {
    const els = SETTINGS_SECTIONS.map((s) => document.getElementById(`settings-${s.id}`)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id.replace("settings-", ""));
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (id) => {
    setActive(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(`settings-${id}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <Card aria-label="Settings sections" className="p-2 lg:sticky lg:top-[88px]">
      <ul className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
        {SETTINGS_SECTIONS.map((s) => {
          const Icon = ICONS[s.icon];
          const on = active === s.id;
          return (
            <li key={s.id} className="shrink-0">
              <Button variant="unstyled"
                type="button"
                onClick={() => go(s.id)}
                aria-current={on ? "true" : undefined}
                className={cn(
                  "relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13px] font-semibold whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                  s.danger ? "text-rose-600 hover:bg-rose-50" : on ? "text-primary" : "text-slate-600 hover:bg-primary-50/70",
                )}
              >
                {on && !s.danger ? <motion.span layoutId="settings-nav-pill" className="absolute inset-0 rounded-xl bg-primary-100/70" transition={{ type: "spring", stiffness: 420, damping: 34 }} /> : null}
                <Icon className="relative size-[18px]" />
                <span className="relative">{s.label}</span>
              </Button>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
