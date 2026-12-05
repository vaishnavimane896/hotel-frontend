import { Check, Monitor, Moon, Palette, Sun } from "lucide-react";
import { motion } from "motion/react";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import { ACCENTS, THEMES } from "@/data/user/userSettingsData";
import { useAccountStore } from "@/context/user/userAccountStore";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const THEME_ICONS = { light: Sun, dark: Moon, system: Monitor };

/** Theme + accent colour. Changes apply live to the whole customer dashboard (see useUserAppearance). */
export default function AppearanceCard() {
  const { theme, accent } = useAccountStore((s) => s.appearance);
  const setAppearance = useAccountStore((s) => s.setAppearance);

  return (
    <SectionCard id="settings-appearance" icon={Palette} title="Appearance" description="Customize how the app looks.">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span id="theme-label" className="w-24 text-[13px] font-medium text-slate-700">Theme</span>
          <div role="radiogroup" aria-labelledby="theme-label" className="flex flex-wrap gap-2">
            {THEMES.map((t) => {
              const Icon = THEME_ICONS[t.id];
              const on = theme === t.id;
              return (
                <Button variant="unstyled"
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setAppearance({ theme: t.id })}
                  className={cn("relative flex h-10 items-center gap-2 rounded-xl border px-3.5 text-[13px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring", on ? "border-transparent text-primary-foreground" : "border-border bg-card text-slate-700 hover:bg-primary-50/60")}
                >
                  {on ? <motion.span layoutId="theme-pill" className="absolute inset-0 rounded-xl bg-primary" transition={{ type: "spring", stiffness: 420, damping: 34 }} /> : null}
                  <Icon className="relative size-4" /><span className="relative">{t.label}</span>
                </Button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span id="accent-label" className="w-24 text-[13px] font-medium text-slate-700">Primary Color</span>
          <div role="radiogroup" aria-labelledby="accent-label" className="flex flex-wrap gap-2.5">
            {ACCENTS.map((a) => {
              const on = accent === a.id;
              return (
                <motion.button
                  key={a.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={a.label}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setAppearance({ accent: a.id })}
                  className={cn("relative grid size-9 place-items-center rounded-full outline-none ring-offset-2 ring-offset-card transition-shadow focus-visible:ring-2 focus-visible:ring-slate-900", on && "ring-2 ring-slate-900/80")}
                  style={{ background: a.hex }}
                >
                  {on ? <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 22 }}><Check className="size-4 text-white" strokeWidth={3} /></motion.span> : null}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
