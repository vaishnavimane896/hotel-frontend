import { DesignSelect } from "@/components/common/DesignForm";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React from "react";

export function FormField({ label, value, onChange, icon: Icon, type = "text", span = 1, disabled, error }) {
  const id = React.useId();
  return (
    <div className={span === 2 ? "col-span-2 sm:col-span-2" : ""}>
      <Label htmlFor={id} className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </Label>
      <div className="relative">
        {Icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-slate-400">
            <Icon className="h-4 w-4" />
          </span>
        )}
        <Input
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          onChange={(e) => onChange?.(e.target.value)}
          className={`h-10 rounded-xl border-border text-sm text-foreground transition-all focus-visible:border-primary-300 focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary-100 disabled:cursor-default disabled:opacity-100 disabled:text-slate-600 ${
            disabled ? "bg-slate-50" : "bg-card border-primary-200"
          } ${error ? "border-rose-300" : ""} ${Icon ? "pl-9" : "pl-3"}`}
        />
      </div>
      {error && <p className="mt-1 text-[11px] font-medium text-rose-600">{error}</p>}
    </div>
  );
}

export function SelectField({ label, value, onChange, options, icon, disabled }) {
  const id = React.useId();
  return (
    <div>
      <Label htmlFor={id} className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </Label>
      <DesignSelect
        id={id}
        icon={icon}
        value={value}
        onChange={onChange}
        options={options}
        disabled={disabled}
        className={`h-10 text-sm font-normal disabled:opacity-100 ${disabled ? "bg-slate-50 text-slate-600" : "bg-card border-primary-200"}`}
      />
    </div>
  );
}
