import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectField } from "@/components/ui/select-field";
import { cn } from "@/lib/utils";

/**
 * Shared look for the owner "list" pages (Events, Bookings).
 * UI only — these components hold no data logic.
 */

/** Banner with title, subtitle, a faded photo on the right and the main action button. */
export function OwnerHero({ title, subtitle, image = "/images/events/hero.jpg", children }) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-primary-100 bg-gradient-to-r from-primary-50 via-primary-50 to-primary-100 shadow-sm dark:border-border dark:from-primary-950 dark:via-primary-950 dark:to-primary-900">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-[58%] md:block"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 55%)",
          maskImage: "linear-gradient(to right, transparent 0%, #000 55%)",
        }}
      />
      <div className="relative flex flex-col gap-5 p-6 sm:p-8 md:min-h-[148px] md:flex-row md:items-center md:justify-between">
        <div className="max-w-md">
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-[28px]">{title}</h1>
          {subtitle && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{subtitle}</p>}
        </div>
        {children && <div className="flex flex-wrap items-center gap-2 md:pr-2">{children}</div>}
      </div>
    </section>
  );
}

/** Big-number card: small label, value, a hint line, and a round icon chip. */
export function OwnerStat({ label, value, icon: Icon, tone = "primary", children }) {
  const chip = {
    primary: "bg-primary-100 text-primary-600",
    green: "bg-emerald-100 text-emerald-600",
    purple: "bg-violet-100 text-violet-600",
    orange: "bg-orange-100 text-orange-500",
  }[tone];
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="min-w-0 space-y-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="text-3xl font-bold leading-tight tracking-tight text-foreground">{value}</p>
        {children && <div className="pt-0.5 text-[11px] font-bold">{children}</div>}
      </div>
      <span className={cn("flex size-14 shrink-0 items-center justify-center rounded-full", chip)}>{Icon && <Icon className="size-6" />}</span>
    </div>
  );
}

/** Rounded search box used in the filter row. */
export function OwnerSearch({ value, onChange, placeholder, label }) {
  return (
    <div className="relative min-w-0 flex-1 basis-64">
      <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label || placeholder}
        className="h-11 rounded-full bg-card pl-11 pr-4 text-sm focus-visible:border-primary"
      />
    </div>
  );
}

/** Pill-shaped native select. `options` is [[value, label], …]. */
export function OwnerSelect({ value, onChange, options, label }) {
  return (
    <SelectField
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={label}
      wrapperClassName="w-auto"
      className="h-11 rounded-full bg-card pl-5 pr-10 text-sm font-medium text-foreground focus-visible:border-primary"
    >
      {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
    </SelectField>
  );
}

/** Outlined "Filter" button. When filters are active it clears them. */
export function OwnerFilterButton({ active, onClick }) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onClick}
      className={cn(
        "h-11 gap-2 rounded-full px-5 text-sm font-semibold text-primary-600",
        active ? "border-primary bg-primary-50 hover:bg-primary-50" : "border-primary/60 bg-card hover:bg-primary-50",
      )}
    >
      <SlidersHorizontal className="size-4" />
      {active ? "Clear filters" : "Filter"}
    </Button>
  );
}

/** Row of pill tabs. `tabs` is [{ id, label, count, icon }]. */
export function OwnerPillTabs({ tabs, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {tabs.map(({ id, label, count, icon: Icon }) => {
        const on = value === id;
        return (
          <Button
            key={id}
            type="button"
            role="tab"
            variant="outline"
            aria-selected={on}
            onClick={() => onChange(id)}
            className={cn(
              "h-auto gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold",
              on ? "border-primary bg-primary text-white shadow-md shadow-primary/25 hover:bg-primary hover:text-white" : "bg-card text-slate-700 hover:border-primary/40 dark:text-slate-200",
            )}
          >
            {Icon && <Icon className={cn("size-3.5", on ? "text-white" : "text-primary")} />}
            {label}{count !== undefined && ` (${count})`}
          </Button>
        );
      })}
    </div>
  );
}

/** Dot + label status pill used in lists. */
const STATUS_STYLE = {
  Confirmed: ["bg-emerald-50 text-emerald-700", "bg-emerald-500"],
  Upcoming: ["bg-emerald-50 text-emerald-700", "bg-emerald-500"],
  Published: ["bg-emerald-50 text-emerald-700", "bg-emerald-500"],
  Pending: ["bg-orange-50 text-orange-600", "bg-orange-500"],
  "Few seats": ["bg-orange-50 text-orange-600", "bg-orange-500"],
  Waitlist: ["bg-sky-50 text-sky-700", "bg-sky-500"],
  Completed: ["bg-primary-50 text-primary-600", "bg-primary-500"],
  Ended: ["bg-violet-50 text-violet-700", "bg-violet-500"],
  Cancelled: ["bg-slate-100 text-slate-600", "bg-slate-400"],
  Draft: ["bg-slate-100 text-slate-600", "bg-slate-400"],
  Declined: ["bg-rose-50 text-rose-700", "bg-rose-500"],
  "No Show": ["bg-rose-50 text-rose-700", "bg-rose-500"],
  "Sold out": ["bg-rose-50 text-rose-700", "bg-rose-500"],
};
export function DotBadge({ status, label }) {
  const [box, dot] = STATUS_STYLE[status] || STATUS_STYLE.Draft;
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold", box)}>
      <span className={cn("size-1.5 rounded-full", dot)} />
      {label || status}
    </span>
  );
}
