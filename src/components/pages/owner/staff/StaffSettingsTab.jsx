import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SlidersHorizontal, CalendarClock, Bell, ShieldCheck, Lock, ArrowDownUp, Check, Download, UserCog, FileCheck2, Timer, BellRing, Fingerprint } from "lucide-react";
import { initialStaffSettings, DEPARTMENTS, ROLE_OPTIONS } from "@/data/staffDesignData";
import { Panel, PanelHeader, IconTile, Pill, PrimaryButton, GhostButton, Stagger, Rise, inputCls, selectTriggerCls } from "./staffUi";
import { Button } from "@/components/ui/button";

const sections = [
  { id: "general", label: "General", desc: "IDs, hours, week off", icon: SlidersHorizontal, tone: "orange" },
  { id: "attendance", label: "Attendance", desc: "Grace and overtime", icon: CalendarClock, tone: "blue" },
  { id: "notifications", label: "Notifications", desc: "Alerts for managers", icon: Bell, tone: "violet" },
  { id: "roles", label: "Default Roles", desc: "Starting role", icon: ShieldCheck, tone: "emerald" },
  { id: "access", label: "Access Control", desc: "PIN and sessions", icon: Lock, tone: "rose" },
  { id: "data", label: "Import/Export", desc: "Move data in or out", icon: ArrowDownUp, tone: "sky" },
];

function SelectField({ id, label, value, onChange, options }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs font-semibold text-slate-700 dark:text-slate-300">{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className={selectTriggerCls}><SelectValue /></SelectTrigger>
        <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  );
}

function InputField({ id, label, hint, ...props }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-xs font-semibold text-slate-700 dark:text-slate-300">{label}</Label>
      <Input id={id} className={inputCls} {...props} />
      {hint && <p className="text-[11px] text-slate-400">{hint}</p>}
    </div>
  );
}

function ToggleRow({ id, icon: Icon, tone = "orange", title, desc, checked, onChange }) {
  return (
    <div className={`flex items-center justify-between gap-4 rounded-2xl border p-4 transition ${checked ? "border-primary-200 bg-primary-50/60 dark:border-primary-500/30 dark:bg-primary-500/10" : "border-slate-200/70 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40"}`}>
      <div className="flex items-center gap-3">
        <IconTile icon={Icon} tone={tone} size="sm" />
        <div>
          <Label htmlFor={id} className="cursor-pointer text-sm font-bold text-foreground dark:text-slate-100">{title}</Label>
          <p className="text-xs text-muted-foreground dark:text-slate-400">{desc}</p>
        </div>
      </div>
      <Switch id={id} checked={checked} onCheckedChange={onChange} className="data-checked:bg-primary-500" />
    </div>
  );
}

export default function StaffSettingsTab() {
  const [section, setSection] = React.useState("general");
  const [saved, setSaved] = React.useState(initialStaffSettings);
  const [s, setS] = React.useState(initialStaffSettings);
  const [justSaved, setJustSaved] = React.useState(false);

  const set = (k) => (v) => { setJustSaved(false); setS((p) => ({ ...p, [k]: v })); };
  const onInput = (k) => (e) => set(k)(e.target.value);
  const dirty = JSON.stringify(s) !== JSON.stringify(saved);
  const active = sections.find((x) => x.id === section);
  const exampleId = s.idFormat.replace("{number}", "005");

  const exportCsv = () => {
    const blob = new Blob([`Setting,Value\n${Object.entries(s).map(([k, v]) => `${k},"${v}"`).join("\n")}`], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "staff-settings.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Stagger>
      <div className="grid gap-5 md:grid-cols-[260px_1fr]">
        <Rise>
          <Panel className="p-3 md:sticky md:top-4">
            <nav aria-label="Settings sections" className="flex gap-1.5 overflow-x-auto md:flex-col">
              {sections.map(({ id, label, desc, icon: Icon, tone }) => {
                const on = section === id;
                return (
                  <Button variant="ghost" key={id} type="button" onClick={() => setSection(id)} aria-current={on ? "page" : undefined}
                    className={`h-auto border-0 justify-start flex shrink-0 items-center gap-3 rounded-2xl p-2.5 text-left transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20 ${on ? "bg-primary-50 shadow-sm dark:bg-primary-500/10" : "hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    <IconTile icon={Icon} tone={on ? tone : "stone"} size="sm" />
                    <span className="min-w-0">
                      <span className={`block text-sm font-bold ${on ? "text-primary-700 dark:text-primary-300" : "text-slate-700 dark:text-slate-300"}`}>{label}</span>
                      <span className="hidden text-[11px] text-slate-400 md:block">{desc}</span>
                    </span>
                  </Button>
                );
              })}
            </nav>
          </Panel>
        </Rise>

        <Rise>
          <Panel className="overflow-hidden">
            <PanelHeader art="small" icon={active.icon} tone={active.tone} title={active.id === "general" ? "General Settings" : active.label} subtitle={active.desc}
              right={dirty ? <Pill tone="amber" dot>Unsaved changes</Pill> : justSaved ? <Pill tone="emerald"><Check className="h-3 w-3" /> Saved</Pill> : null} />
            <div className="space-y-5 p-5">
              {section === "general" && (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <InputField id="idFormat" label="Staff ID Format" value={s.idFormat} onChange={onInput("idFormat")} hint={`Example: ${exampleId}`} />
                    <SelectField id="defaultDept" label="Default Department" value={s.defaultDept} onChange={set("defaultDept")} options={DEPARTMENTS} />
                    <InputField id="workStart" type="time" label="Work Start Time" value={s.workStart} onChange={onInput("workStart")} />
                    <InputField id="workEnd" type="time" label="Work End Time" value={s.workEnd} onChange={onInput("workEnd")} />
                    <SelectField id="weekOff" label="Week Off" value={s.weekOff} onChange={set("weekOff")} options={["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]} />
                  </div>
                  <div className="space-y-3">
                    <ToggleRow id="selfUpdate" icon={UserCog} tone="blue" title="Allow Self Profile Update" desc="Allow staff to update their own profile information" checked={s.selfUpdate} onChange={set("selfUpdate")} />
                    <ToggleRow id="requireApproval" icon={FileCheck2} tone="violet" title="Require Approval for Changes" desc="Require admin approval for profile changes" checked={s.requireApproval} onChange={set("requireApproval")} />
                  </div>
                </>
              )}
              {section === "attendance" && (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <InputField id="grace" type="number" min="0" label="Grace period (minutes)" value={s.graceMinutes} onChange={onInput("graceMinutes")} hint="Staff can clock in this late without a mark." />
                    <InputField id="lateAfter" type="number" min="0" label="Mark as late after (minutes)" value={s.lateAfter} onChange={onInput("lateAfter")} />
                  </div>
                  <ToggleRow id="overtime" icon={Timer} tone="amber" title="Track overtime" desc="Record hours worked beyond the shift end time" checked={s.overtime} onChange={set("overtime")} />
                </>
              )}
              {section === "notifications" && (
                <div className="space-y-3">
                  <ToggleRow id="notifyLate" icon={BellRing} tone="rose" title="Late arrivals" desc="Alert managers when a staff member clocks in late" checked={s.notifyLate} onChange={set("notifyLate")} />
                  <ToggleRow id="notifyLeave" icon={CalendarClock} tone="amber" title="Leave requests" desc="Alert managers when someone requests leave" checked={s.notifyLeave} onChange={set("notifyLeave")} />
                  <ToggleRow id="notifyNew" icon={UserCog} tone="emerald" title="New staff added" desc="Alert admins whenever a staff profile is created" checked={s.notifyNewStaff} onChange={set("notifyNewStaff")} />
                </div>
              )}
              {section === "roles" && (
                <>
                  <div className="max-w-sm"><SelectField id="defaultRole" label="Role for new staff" value={s.defaultRole} onChange={set("defaultRole")} options={ROLE_OPTIONS} /></div>
                  <p className="rounded-2xl bg-slate-50 p-4 text-xs text-muted-foreground dark:bg-slate-800/50">New staff start with this role's permissions until you change it.</p>
                </>
              )}
              {section === "access" && (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <SelectField id="pinLength" label="Login PIN length" value={s.pinLength} onChange={set("pinLength")} options={["4", "6"]} />
                    <InputField id="timeout" type="number" min="5" label="Session timeout (minutes)" value={s.sessionTimeout} onChange={onInput("sessionTimeout")} />
                  </div>
                  <ToggleRow id="twoFactor" icon={Fingerprint} tone="rose" title="Require two-step login for managers" desc="Managers confirm their login with a one-time code" checked={s.twoFactorManagers} onChange={set("twoFactorManagers")} />
                </>
              )}
              {section === "data" && (
                <>
                  <p className="text-xs text-muted-foreground">Download these settings as a CSV, or import a staff list from a spreadsheet.</p>
                  <div className="flex flex-wrap gap-3">
                    <GhostButton onClick={exportCsv}><Download className="h-4 w-4" /> Export settings</GhostButton>
                    
                  </div>
                </>
              )}
            </div>
            {section !== "data" && (
              <div className="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-4 dark:border-slate-800 dark:bg-slate-800/30">
                <PrimaryButton onClick={() => { setSaved(s); setJustSaved(true); }} disabled={!dirty}>Save Changes</PrimaryButton>
              </div>
            )}
          </Panel>
        </Rise>
      </div>
    </Stagger>
  );
}
