import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

/* ---------- inputs & buttons ---------- */
export function SearchInput({ value, onChange, placeholder, label, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <Input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={label || placeholder}
        className="h-11 rounded-2xl border-border bg-slate-50/60 pl-10 pr-3 text-sm text-foreground transition placeholder:text-slate-400 focus-visible:border-primary-400 focus-visible:bg-card focus-visible:ring-4 focus-visible:ring-primary-500/10 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-100 dark:focus-visible:bg-slate-800"
      />
    </div>
  );
}

export const primaryStyle = {
  background: "linear-gradient(180deg, #6090ff, #2d5bff)",
  boxShadow: "0 10px 20px -10px rgba(45,91,255,0.75)",
};

export function PrimaryButton({ className = "", children, ...props }) {
  return (
    <Button
      {...props}
      style={primaryStyle}
      className={`h-11 gap-2 rounded-2xl border-0 px-5 text-sm font-bold text-white transition hover:-translate-y-px hover:brightness-105 active:translate-y-0 disabled:opacity-50 disabled:shadow-none ${className}`}
    >
      {children}
    </Button>
  );
}

export function GhostButton({ className = "", children, ...props }) {
  return (
    <Button
      variant="outline"
      {...props}
      className={`h-11 gap-2 rounded-2xl border-border bg-card px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 ${className}`}
    >
      {children}
    </Button>
  );
}

export const selectTriggerCls =
  "h-11 w-full rounded-2xl border-border bg-card text-sm dark:border-slate-700 dark:bg-slate-900";
export const inputCls =
  "h-11 rounded-2xl border-border bg-slate-50/60 text-sm focus-visible:border-primary-400 focus-visible:ring-4 focus-visible:ring-primary-500/10 dark:border-slate-700 dark:bg-slate-800/50";
