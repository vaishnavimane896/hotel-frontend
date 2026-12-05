import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

/**
 * Shared form primitives (all built on shadcn/ui) styled to the DineFlow design:
 * rounded-xl, soft stone borders, orange focus ring.
 */

export const focusRing =
  "focus-visible:border-primary-300 focus-visible:ring-2 focus-visible:ring-primary-100";

/** shadcn Input with the DineFlow look. */
export const DesignInput = React.forwardRef(function DesignInput({ className, ...props }, ref) {
  return (
    <Input
      ref={ref}
      {...props}
      className={cn("h-10 rounded-xl border-border bg-card text-xs font-medium text-foreground", focusRing, className)}
    />
  );
});

export const DesignTextarea = React.forwardRef(function DesignTextarea({ className, ...props }, ref) {
  return (
    <Textarea
      ref={ref}
      {...props}
      className={cn("min-h-20 rounded-xl border-border bg-card text-xs font-medium text-foreground", focusRing, className)}
    />
  );
});

/** Label + control, stacked. */
export function FormField({ label, htmlFor, hint, required, children, className = "" }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <Label htmlFor={htmlFor} className="text-xs font-bold text-foreground dark:text-slate-200">
          {label}
          {required && <span className="text-red-500">*</span>}
        </Label>
      )}
      {children}
      {hint && <p className="text-[11px] text-muted-foreground">{hint}</p>}
    </div>
  );
}

/**
 * DesignSelect — shadcn Select driven by a simple options array.
 * options: ["A","B"] or [{ value, label }]
 */
export function DesignSelect({
  value,
  onChange,
  options = [],
  placeholder,
  icon: Icon,
  className = "",
  triggerClassName = "",
  size = "default",
  id,
  disabled,
}) {
  const opts = options.map((o) => (typeof o === "object" ? o : { value: o, label: o }));
  const labelOf = (v) => opts.find((o) => String(o.value) === String(v))?.label ?? v;
  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger
        id={id}
        size={size}
        className={cn(
          "h-10 w-full rounded-xl border-border bg-card text-xs font-semibold text-foreground",
          focusRing,
          className,
          triggerClassName,
        )}
      >
        {Icon && <Icon className="h-4 w-4 text-primary-500" />}
        <SelectValue placeholder={placeholder}>{(v) => (v ? labelOf(v) : placeholder)}</SelectValue>
      </SelectTrigger>
      <SelectContent>
        {opts.map((o) => (
          <SelectItem key={String(o.value)} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** Compact select for filter bars (auto width). */
export function FilterSelect({ className = "", ...props }) {
  return <DesignSelect {...props} className={cn("h-9 w-auto min-w-32", className)} />;
}

/**
 * SwitchRow — [icon] title / description ........ [Switch]  (controlled, no react-hook-form).
 * Matches the "Public Access / Require OTP" rows in the design.
 */
export function SwitchRow({
  title,
  desc,
  icon: Icon,
  checked,
  onChange,
  disabled,
  id,
  tint = false,
  bordered = false,
  className = "",
}) {
  const autoId = React.useId();
  const uid = id || autoId;
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 py-3",
        bordered && "rounded-xl border px-3.5 py-2.5",
        bordered && (tint ? "border-primary-100 bg-primary-50/70" : "border-slate-200/80 bg-card"),
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        {Icon && <Icon className="h-4 w-4 shrink-0 text-slate-600" />}
        <div className="min-w-0">
          <Label htmlFor={uid} className="cursor-pointer text-[13px] font-bold leading-tight text-foreground dark:text-slate-100">
            {title}
          </Label>
          {desc && <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{desc}</p>}
        </div>
      </div>
      <Switch
        id={uid}
        checked={!!checked}
        onCheckedChange={onChange}
        disabled={disabled}
        className="data-checked:bg-slate-900 data-unchecked:bg-slate-300"
      />
    </div>
  );
}
