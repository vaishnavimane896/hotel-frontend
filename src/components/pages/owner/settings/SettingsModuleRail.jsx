import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import { SETTINGS_MODULES } from "@/components/pages/owner/settings/settingsModules";
import { motion } from "motion/react";

export default function SettingsModuleRail({
  canScrollLeft,
  canScrollRight,
  currentPath,
  handleScroll,
  scrollRef,
  updateScrollState,
}) {
  return (
    <div className="relative rounded-2xl border border-slate-200/80 bg-card p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {canScrollLeft && (
        <>
          <div className="pointer-events-none absolute inset-y-1.5 left-1.5 z-10 w-12 rounded-l-xl bg-gradient-to-r from-white via-white/80 to-transparent dark:from-slate-900 dark:via-slate-900/80" />
          <Button variant="ghost"
            type="button"
            onClick={() => handleScroll("left")}
            className="absolute left-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-white/95 text-slate-700 shadow-md transition-all hover:scale-105 dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-200"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </>
      )}

      <div
        ref={scrollRef}
        onScroll={updateScrollState}
        className="flex items-center gap-1.5 overflow-x-auto scroll-smooth px-1 py-0.5 scrollbar-none"
      >
        {SETTINGS_MODULES.map((item) => {
          const Icon = item.icon;
          const isCurrent = currentPath.startsWith(item.href);

          return (
            <NavLink
              key={item.id}
              to={item.href}
              data-module-id={item.id}
              className="group relative shrink-0 select-none"
            >
              <div
                className={`relative z-10 flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                  isCurrent
                    ? "font-bold text-white"
                    : "text-slate-600 hover:bg-slate-100/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100"
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 transition-colors ${
                    isCurrent
                      ? "text-white"
                      : "text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-300"
                  }`}
                />
                <span>{item.label}</span>
              </div>

              {isCurrent && (
                <motion.div
                  layoutId="settingsActiveTabIndicator"
                  className="absolute inset-0 z-0 rounded-xl bg-gradient-to-r from-primary to-[#1a40e6] shadow-sm shadow-primary-500/30"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
            </NavLink>
          );
        })}
      </div>

      {canScrollRight && (
        <>
          <div className="pointer-events-none absolute inset-y-1.5 right-1.5 z-10 w-12 rounded-r-xl bg-gradient-to-l from-white via-white/80 to-transparent dark:from-slate-900 dark:via-slate-900/80" />
          <Button variant="ghost"
            type="button"
            onClick={() => handleScroll("right")}
            className="absolute right-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-white/95 text-slate-700 shadow-md transition-all hover:scale-105 dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-200"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </>
      )}
    </div>
  );
}
