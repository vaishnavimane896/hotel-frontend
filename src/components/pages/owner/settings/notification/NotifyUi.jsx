import { Controller } from "react-hook-form";
import { Clock } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import SectionCard from "../SectionCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";

/** Time options every 30 min -> value "23:00", label "11:00 PM" */
export const TIME_OPTIONS = Array.from({ length: 48 }, (_, i) => {
  const h = Math.floor(i / 2);
  const m = i % 2 ? "30" : "00";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return {
    value: `${String(h).padStart(2, "0")}:${m}`,
    label: `${String(h12).padStart(2, "0")}:${m} ${h < 12 ? "AM" : "PM"}` };
});

/**
 * NotifySection — used by Notification, Staff & Roles and Security pages.
 * Renders the same SectionCard as Business / Restaurant settings
 * (big numbered chip, peach wash, single art badge on the right).
 */
export function NotifySection({
  index,
  icon: Icon,
  title,
  desc,
  art: Art,
  right,
  children,
  className = "" }) {
  return (
    <SectionCard
      index={index != null ? String(index).padStart(2, "0") : undefined}
      title={title}
      desc={desc}
      art={Art || Icon}
      right={right}
      className={className}
    >
      {children}
    </SectionCard>
  );
}

/**
 * White bordered toggle row: [icon] title / description ........ [switch]
 *  - tone:     "dark" (default, black switch) | "orange"
 *  - tint:     peach background row
 *  - iconTile: show the icon inside an orange-tinted rounded tile
 */
export function ToggleRow({
  control,
  name,
  title,
  desc,
  icon: Icon,
  tone = "dark",
  tint = false,
  iconTile = false,
  className = "" }) {
  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 shadow-[0_1px_0_rgba(28,25,23,0.02)] ${
        tint
          ? "border-primary-100 bg-primary-50/70"
          : "border-slate-200/80 bg-card"
      } ${className}`}
    >
      <div className="flex min-w-0 items-center gap-3">
        {Icon &&
          (iconTile ? (
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary-200 bg-primary-50 text-primary-500">
              <Icon className="h-4 w-4" />
            </span>
          ) : (
            <Icon className="h-4 w-4 shrink-0 text-slate-700" />
          ))}
        <div className="min-w-0">
          <Label
            htmlFor={name}
            className="block cursor-pointer text-[13px] font-bold leading-tight text-foreground"
          >
            {title}
          </Label>
          {desc && (
            <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
              {desc}
            </p>
          )}
        </div>
      </div>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Switch
            id={name}
            checked={!!field.value}
            onCheckedChange={field.onChange}
            className={
              tone === "orange"
                ? "data-checked:bg-primary-500 data-unchecked:bg-slate-300"
                : "data-checked:bg-slate-900 data-unchecked:bg-slate-300"
            }
          />
        )}
      />
    </div>
  );
}

/** Label + number input (stacked) */
export function NumberField({ register, name, label, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-slate-200/80 bg-card px-3.5 py-2.5 ${className}`}
    >
      <Label
        htmlFor={name}
        className="block text-[12px] font-bold leading-normal text-foreground"
      >
        {label}
      </Label>
      <Input
        id={name}
        type="number"
        min="0"
        {...register(name)}
        className="mt-1.5 h-9 rounded-lg border-border bg-card px-3 text-xs font-medium text-foreground outline-none transition-colors focus-visible:border-primary-300 focus-visible:ring-2 focus-visible:ring-primary-100 md:text-xs"
      />
    </div>
  );
}

/** Label + number input (inline, label left) */
export function InlineNumberField({ register, name, label, className = "" }) {
  return (
    <div
      className={`flex flex-col gap-2 rounded-xl border border-slate-200/80 bg-card px-3.5 py-2.5 sm:flex-row sm:items-center ${className}`}
    >
      <Label
        htmlFor={name}
        className="shrink-0 text-[12px] font-bold leading-normal text-foreground"
      >
        {label}
      </Label>
      <Input
        id={name}
        type="number"
        min="0"
        {...register(name)}
        className="flex-1 h-9 rounded-lg border-border bg-card px-3 text-xs font-medium text-foreground outline-none transition-colors focus-visible:border-primary-300 focus-visible:ring-2 focus-visible:ring-primary-100 md:text-xs"
      />
    </div>
  );
}

/** Clock-icon time dropdown (native select so it works with react-hook-form) */
export function TimeSelect({ register, name, label }) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-card px-3.5 py-2.5">
      <Label htmlFor={name} className="block text-[12px] font-bold leading-normal text-foreground">
        {label}
      </Label>
      <div className="relative mt-1.5">
        <Clock className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-foreground" />
        <SelectField
          id={name}
          {...register(name)}
          className="h-10 cursor-pointer rounded-lg border-border bg-card pl-9 pr-9 text-[13px] font-semibold text-foreground outline-none transition-colors focus-visible:border-primary-300 focus-visible:ring-2 focus-visible:ring-primary-100"
        >
          {TIME_OPTIONS.map((t) => (
            <SelectFieldOption key={t.value} value={t.value}>
              {t.label}
            </SelectFieldOption>
          ))}
        </SelectField>
      </div>
    </div>
  );
}
