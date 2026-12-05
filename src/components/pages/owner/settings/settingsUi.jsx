import { useState, useCallback } from "react";
import { LayoutGrid, Check } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { motion } from "motion/react";
import { Input } from "@/components/ui/input";
import SettingsTopNavbar from "./SettingsTopNavbar";
import DesignCard from "@/components/common/DesignCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table as UiTable, TableBody, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const ORANGE = "#2d5bff";

export function useToast() {
  const [msg, setMsg] = useState("");
  const show = useCallback((m) => { setMsg(m); setTimeout(() => setMsg(""), 1800); }, []);
  const Toast = () => msg ? (
    <div role="status" className="fixed right-4 top-4 z-[100] flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xl">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500"><Check className="h-3 w-3" /></span>{msg}
    </div>) : null;
  return { show, Toast };
}

/** Peach hero: orange icon tile, SETTINGS eyebrow, title (+badge), subtitle, All Modules button, faded art on the right. */
export function Hero({ icon: Icon, title, subtitle, badge, art: Art, actions }) {
  return (
    <div className="space-y-4">
    <div className="relative overflow-hidden rounded-3xl border border-primary-200/50 shadow-sm" style={{ background: "linear-gradient(135deg,#f8fafc 0%,#eef2ff 45%,#dbe4ff 100%)" }}>
      <div className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full bg-primary-300/25 blur-2xl" />
      {Art && (
        <div aria-hidden className="pointer-events-none absolute bottom-0 right-40 top-0 hidden w-56 md:block">
          <span className="absolute right-6 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary-200/70 to-amber-100/50" />
          <span className="absolute left-4 top-6 h-3 w-3 rounded-full bg-primary-300/60" />
          <span className="absolute bottom-6 left-10 h-2 w-2 rounded-full bg-amber-300/80" />
          <Art className="absolute right-[3.25rem] top-1/2 h-20 w-20 -translate-y-1/2 text-primary drop-shadow-md" strokeWidth={1.3} />
        </div>
      )}
      <div className="relative flex flex-wrap items-start justify-between gap-4 p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-md shadow-primary-300/50" style={{ background: "linear-gradient(180deg,#6090ff,#2d5bff)" }}>
            <Icon className="h-6 w-6" />
          </span>
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-primary">Settings</p>
            <h1 className="flex flex-wrap items-center gap-2 text-2xl font-extrabold leading-tight text-foreground">{title}{badge}</h1>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2 sm:flex-row sm:items-center">
          {actions}
          <Button type="button" variant="outline" size="sm" onClick={() => window.dispatchEvent(new Event("settings:open-modules"))} className="h-8 shrink-0 gap-1.5 rounded-lg border-primary-100 bg-card px-3 text-xs font-bold text-slate-700 shadow-sm transition hover:border-primary hover:bg-card hover:text-primary">
            <LayoutGrid className="h-3.5 w-3.5" /> All Modules
          </Button>
        </div>
      </div>
    </div>
    {/* Module rail sits right under the banner */}
    <SettingsTopNavbar />
    </div>
  );
}

/** Pills – active tab is a solid orange pill. tabs: [{id,label,icon}] */
export function PillTabs({ tabs, active, onChange }) {
  return (
    <div className="max-w-full overflow-x-auto">
      <div className="inline-flex gap-1 rounded-xl border border-primary-100 bg-white/80 p-1 shadow-sm">
        {tabs.map(({ id, label, icon: I }) => (
          <Button
            key={id}
            type="button"
            variant="ghost"
            onClick={() => onChange(id)}
            className={`relative h-8 shrink-0 gap-1.5 whitespace-nowrap rounded-lg px-3.5 text-xs font-semibold transition hover:bg-primary-50 ${active === id ? "text-white hover:bg-transparent hover:text-white" : "text-slate-600"}`}
          >
            {active === id && (
              <motion.span
                layoutId="pilltabs-active"
                className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {I && <I className="h-3.5 w-3.5" />}{label}
            </span>
          </Button>
        ))}
      </div>
    </div>
  );
}

/**
 * Settings card — same look as Business settings: peach wash, big numbered chip
 * (01, 02 … auto-counted inside a `.sec-scope` page wrapper), soft art badge on the right.
 * Now a thin wrapper over the shared <DesignCard> (shadcn Card + framer-motion).
 *  - art:   icon shown in the decorative badge (defaults to `icon`)
 *  - index: pass `false` to hide the number chip
 */
export function Card({ icon, art, title, desc, right, index = true, children, className = "" }) {
  return (
    <DesignCard
      icon={icon}
      art={art}
      title={title}
      desc={desc}
      right={right}
      index={index ? true : false}
      className={className}
    >
      {children}
    </DesignCard>
  );
}

export const Orange = ({ className = "", ...p }) => (
  <Button
    type="button"
    {...p}
    className={`h-9 gap-1.5 rounded-lg px-4 text-xs font-bold text-white shadow-md shadow-primary-300/50 transition hover:-translate-y-px hover:brightness-105 hover:text-white disabled:opacity-60 border-0 ${className}`}
    style={{ background: "linear-gradient(180deg,#6090ff,#2d5bff)" }}
  />
);
export const Outline = ({ className = "", ...p }) => (
  <Button
    type="button"
    variant="outline"
    {...p}
    className={`h-8 gap-1.5 rounded-lg border-primary-200 bg-card px-3 text-xs font-bold text-primary transition hover:bg-primary-50 hover:text-primary ${className}`}
  />
);

export const Status = ({ ok = true, children }) => (
  <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${ok ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>
    <span className={`h-1.5 w-1.5 rounded-full ${ok ? "bg-emerald-500" : "bg-red-500"}`} />{children}
  </span>
);

/** Plain row: label (+hint) left, switch right. */
export const ToggleLine = ({ label, hint, icon: I, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4 py-3">
    <div className="flex items-center gap-3">{I && <I className="h-4 w-4 text-muted-foreground" />}<div><Label className="text-sm font-semibold text-foreground">{label}</Label>{hint && <p className="text-[11px] text-muted-foreground">{hint}</p>}</div></div>
    <Switch checked={checked} onCheckedChange={onChange} aria-label={label} />
  </div>
);
/** Bordered tile version (used in Reception & Printing). */
export const ToggleTile = (p) => (
  <div className={`rounded-xl border px-4 transition hover:border-primary-300 ${p.checked ? "border-primary-300 bg-primary-50/70 shadow-sm shadow-primary-100" : "border-border bg-slate-50/60"}`}><ToggleLine {...p} /></div>
);

export const Field = ({ label, children }) => (
  <div className="space-y-1.5"><Label className="text-xs font-bold text-foreground">{label}</Label>{children}</div>
);
export const SelectField = ({ label, value, onChange, options }) => (
  <Field label={label}>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-10 w-full border-border bg-card text-xs"><SelectValue /></SelectTrigger>
      <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
    </Select>
  </Field>
);
export const InputField = ({ label, value, onChange, suffix, ...r }) => (
  <Field label={label}>
    <div className="flex items-center gap-2"><Input value={value} onChange={(e) => onChange(e.target.value)} className="h-10 border-border bg-card text-xs" {...r} />{suffix && <span className="text-xs text-muted-foreground">{suffix}</span>}</div>
  </Field>
);

export const Table = ({ head, children }) => (
  <div className="overflow-x-auto rounded-xl border border-slate-100">
    <UiTable className="text-left text-xs">
      <TableHeader className="bg-slate-50 text-muted-foreground"><TableRow className="border-b-0 hover:bg-transparent">{head.map((h) => <TableHead key={h} className="h-auto px-4 py-2.5 text-xs font-semibold text-muted-foreground">{h}</TableHead>)}</TableRow></TableHeader>
      <TableBody className="[&>tr]:border-b-0 [&>tr]:border-t [&>tr]:border-slate-100 [&_td]:px-4 [&_td]:py-3 [&_td]:whitespace-normal">{children}</TableBody>
    </UiTable>
  </div>
);

/** Tiny state helper: const [v,set]=useSet({...}); set("key")(value) */
export function useSet(init) {
  const [v, setV] = useState(init);
  return [v, (k) => (x) => setV((p) => ({ ...p, [k]: x }))];
}

/** Simple tab body: one card of toggles (for tabs that only need a few switches). */
export function ToggleCard({ icon, title, desc, items }) {
  const [v, set] = useSet(Object.fromEntries(items.map(([k, , d]) => [k, !!d])));
  return (
    <Card icon={icon} title={title} desc={desc}>
      <div className="divide-y divide-slate-100">{items.map(([k, l, h]) => <ToggleLine key={k} label={l} hint={h} checked={v[k]} onChange={set(k)} />)}</div>
    </Card>
  );
}

/** Page shell shared by every module: hero + pill tabs + body for the active tab. */
export function ModulePage({ icon, art, title, subtitle, tabs, render }) {
  const [active, setActive] = useState(tabs[0].id);
  return (
    <div className="sec-scope mx-auto max-w-7xl space-y-5 pb-8">
      <Hero icon={icon} art={art} title={title} subtitle={subtitle} />
      <PillTabs tabs={tabs} active={active} onChange={setActive} />
      {render(active)}
    </div>
  );
}
