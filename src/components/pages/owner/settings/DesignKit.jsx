import { Hero } from "./settingsUi";
import SettingsSubNav from "./SettingsSubNav";


import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectField as UiSelectField } from "@/components/ui/select-field";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// Re-exports so every settings page imports from one place
export {
  NotifySection as DesignSection,
  ToggleRow,
  NumberField,
  InlineNumberField } from "./notification/NotifyUi";

/* ---------- Hero ---------- */
// Same banner as every other settings page (see settingsUi → Hero).
export function PageHero({ icon, title, subtitle, art, actions }) {
  return <Hero icon={icon} art={art} title={title} subtitle={subtitle} actions={actions} />;
}

/* ---------- Tabs + save bar ---------- */
// Same scrollable tab bar as the Business / Restaurant settings pages.
export function TabsBar({ tabs, active, onChange, right }) {
  return (
    <SettingsSubNav tabs={tabs} activeTab={active} onChange={onChange} rightActions={right} />
  );
}

export function PrimaryButton({ icon: Icon, children, className = "", ...props }) {
  return (
    <Button
      type="button"
      {...props}
      className={`h-10 shrink-0 gap-2 rounded-xl border-0 px-5 text-sm font-bold text-white transition hover:text-white hover:brightness-105 ${className}`}
      style={{
        background: "linear-gradient(180deg, #6090ff, #2d5bff)",
        boxShadow: "0 8px 18px -8px rgba(45,91,255,0.7)" }}
    >
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </Button>
  );
}

/* ---------- Form controls ---------- */
const focusCls =
  "outline-none transition-colors focus:border-primary-300 focus:ring-2 focus:ring-primary-100";

/** Native <select> with icon + chevron. Works with react-hook-form `register`. */
export function SelectField({ icon: Icon, className = "", children, ...props }) {
  return (
    <div className="relative">
      {Icon && (
        <Icon className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-primary-500" />
      )}
      <UiSelectField
        {...props}
        className={`h-10 cursor-pointer rounded-lg border-border bg-card pr-9 text-[13px] font-semibold text-foreground ${
          Icon ? "pl-9" : "pl-3"
        } ${focusCls} ${className}`}
      >
        {children}
      </UiSelectField>
    </div>
  );
}

/** Bordered box: bold label on top, control below */
export function FieldBox({ label, htmlFor, children, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-slate-200/80 bg-card px-3.5 py-2.5 ${className}`}
    >
      <Label htmlFor={htmlFor} className="block text-[12px] font-bold leading-normal text-foreground">
        {label}
      </Label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

/** Bordered box: label on the left, control on the right */
export function InlineBox({ label, htmlFor, children, className = "" }) {
  return (
    <div
      className={`flex flex-col gap-2 rounded-xl border border-slate-200/80 bg-card px-3.5 py-2.5 sm:flex-row sm:items-center ${className}`}
    >
      <Label htmlFor={htmlFor} className="shrink-0 text-[12px] font-bold leading-normal text-foreground">
        {label}
      </Label>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

export function TextInput({ className = "", ...props }) {
  return (
    <Input
      {...props}
      className={`h-9 rounded-lg border-border bg-card px-3 text-xs font-medium text-foreground md:text-xs ${focusCls} ${className}`}
    />
  );
}

/* ---------- Tables ---------- */
export function TableShell({ head = [], children, className = "" }) {
  return (
    <div
      className={`overflow-x-auto rounded-xl border border-slate-200/80 bg-card ${className}`}
    >
      <Table className="min-w-[560px] border-collapse text-left">
        <TableHeader>
          <TableRow className="border-b-0 bg-primary-50/80 hover:bg-primary-50/80">
            {head.map((h, i) => {
              const cfg = typeof h === "string" ? { label: h } : h;
              return (
                <TableHead
                  key={i}
                  className={`h-auto px-3 py-2.5 text-[11px] font-bold text-foreground ${cfg.className || ""}`}
                >
                  {cfg.label}
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody className="[&>tr]:border-b-0 [&>tr]:border-t [&>tr]:border-slate-100 [&_td]:px-3 [&_td]:py-2.5 [&_td]:text-[11.5px] [&_td]:text-slate-700">
          {children}
        </TableBody>
      </Table>
    </div>
  );
}

const PILL_TONES = {
  success: "border-emerald-300 bg-emerald-50 text-emerald-600",
  danger: "border-rose-300 bg-rose-50 text-rose-600",
  info: "border-blue-200 bg-blue-50 text-blue-600",
  warn: "border-amber-300 bg-amber-50 text-amber-700",
  neutral: "border-border bg-slate-50 text-muted-foreground" };

export function Pill({ tone = "neutral", children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10.5px] font-bold ${PILL_TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
