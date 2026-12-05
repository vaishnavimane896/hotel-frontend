import React from "react";
import { Search } from "lucide-react";
import { motion } from "motion/react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import DesignCard from "./DesignCard";
import { cn } from "@/lib/utils";

/**
 * ToolbarCard — rounded white bar holding a search box + filter controls.
 * Built on shadcn Input; children are usually <FilterSelect/> / <Button/>.
 */
export function ToolbarCard({
  search,
  onSearch,
  placeholder = "Search...",
  children,
  className = "",
}) {
  return (
    <DesignCard plain padded={false} className={cn("!rounded-2xl", className)}>
      <div className="flex flex-wrap items-center gap-3 p-3">
        {onSearch && (
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              type="text"
              placeholder={placeholder}
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              className="h-10 rounded-xl border-transparent bg-slate-50 pl-9 pr-4 text-xs placeholder:text-slate-400 focus-visible:border-primary-300 focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary-100"
            />
          </div>
        )}
        {children}
      </div>
    </DesignCard>
  );
}

/**
 * PillRow — category / type chips. Active chip is solid orange with a shared
 * framer-motion highlight that slides between chips.
 * items: [{ id, label, icon? }]
 */
export function PillRow({ items, value, onChange, className = "" }) {
  const group = React.useId();
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {items.map((it) => {
        const active = value === it.id;
        return (
          <Button
            key={it.id}
            type="button"
            variant="outline"
            onClick={() => onChange(it.id)}
            className={cn(
              "relative h-9 gap-1.5 overflow-hidden rounded-xl px-4 text-xs font-bold transition-colors",
              active
                ? "border-transparent text-white shadow-md hover:bg-transparent hover:text-white"
                : "border-border bg-card text-slate-600 hover:border-primary-300 hover:bg-card",
            )}
          >
            {active && (
              <motion.span
                layoutId={`pill-${group}`}
                className="absolute inset-0 bg-primary"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">{it.label}</span>
          </Button>
        );
      })}
    </div>
  );
}

/** Small icon segmented toggle (grid / list). options: [{ id, icon: Icon, label }] */
export function IconToggle({ options, value, onChange }) {
  const group = React.useId();
  return (
    <div className="flex items-center gap-1 rounded-xl bg-primary-50 p-1">
      {options.map(({ id, icon: Icon, label }) => (
        <Button
          key={id}
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={label}
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={cn(
            "relative rounded-lg",
            value === id ? "text-white hover:bg-transparent hover:text-white" : "text-muted-foreground",
          )}
        >
          {value === id && (
            <motion.span
              layoutId={`toggle-${group}`}
              className="absolute inset-0 rounded-lg bg-primary shadow-sm"
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
            />
          )}
          <Icon className="relative z-10 h-4 w-4" />
        </Button>
      ))}
    </div>
  );
}
