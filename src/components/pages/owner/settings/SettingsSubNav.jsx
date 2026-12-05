import { useRef, useState, useEffect, useCallback } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SettingsSubNav({
  tabs,
  activeTab,
  onChange,
  rightActions,
  className = "" }) {
  const scrollRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const update = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update, tabs.length]);

  // keep the active tab visible
  useEffect(() => {
    const el = scrollRef.current?.querySelector(`[data-subtab-id="${activeTab}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    const t = setTimeout(update, 350);
    return () => clearTimeout(t);
  }, [activeTab, update]);

  const scrollBy = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 260, behavior: "smooth" });
    setTimeout(update, 350);
  };

  const arrowCls =
    "absolute top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-white/95 text-slate-700 shadow-md transition-all hover:scale-105 dark:border-slate-800 dark:bg-slate-900/95 dark:text-slate-200";

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1 ${className}`}
    >
      {/* Sub-tabs Segmented Pills */}
      <div className="relative min-w-0 max-w-full rounded-2xl bg-card dark:bg-slate-900 border border-primary-100 dark:border-slate-700/60 shadow-sm p-1.5">
        {canLeft && (
          <>
            <div className="pointer-events-none absolute inset-y-1.5 left-1.5 z-10 w-10 rounded-l-xl bg-gradient-to-r from-white via-white/80 to-transparent dark:from-slate-900 dark:via-slate-900/80" />
            <Button variant="ghost" type="button" aria-label="Scroll left" onClick={() => scrollBy(-1)} className={`h-auto border-0 ${arrowCls} left-2`}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </>
        )}

        <div
          ref={scrollRef}
          onScroll={update}
          className="flex items-center gap-1 overflow-x-auto scroll-smooth scrollbar-none"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <Button variant="ghost"
                key={tab.id}
                data-subtab-id={tab.id}
                type="button"
                onClick={() => onChange(tab.id)}
                className={`h-auto border-0 justify-start relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer select-none shrink-0 ${
                  isActive
                    ? "text-primary font-bold"
                    : "text-muted-foreground hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="settingsSubNavActiveIndicator"
                    className="absolute inset-0 rounded-xl bg-primary-50 dark:bg-primary-500/10 border border-primary-200/70 dark:border-primary-500/20 z-0"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  >
                    <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary" />
                  </motion.div>
                )}

                <span className="relative z-10 flex items-center gap-1.5">
                  {Icon && (
                    <Icon
                      className={`h-3.5 w-3.5 transition-colors ${
                        isActive ? "text-primary" : "text-slate-400 dark:text-slate-500"
                      }`}
                    />
                  )}
                  <span>{tab.label}</span>
                </span>
              </Button>
            );
          })}
        </div>

        {canRight && (
          <>
            <div className="pointer-events-none absolute inset-y-1.5 right-1.5 z-10 w-10 rounded-r-xl bg-gradient-to-l from-white via-white/80 to-transparent dark:from-slate-900 dark:via-slate-900/80" />
            <Button variant="ghost" type="button" aria-label="Scroll right" onClick={() => scrollBy(1)} className={`h-auto border-0 ${arrowCls} right-2`}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </>
        )}
      </div>

      {/* Right Side Action Buttons (e.g., Preview, Save) */}
      {rightActions && (
        <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-auto">
          {rightActions}
        </div>
      )}
    </div>
  );
}
