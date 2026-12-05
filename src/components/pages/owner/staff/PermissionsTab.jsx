import * as React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Check, Eye, PlusCircle, Pencil, Trash2, Download, LayoutDashboard, ClipboardList, Armchair,
  UtensilsCrossed, Boxes, Users, UserCog, BarChart3, Settings as SettingsIcon, ShieldCheck, RotateCcw,
} from "lucide-react";
import { initialPermissionMatrix, PERMISSION_MODULES, PERMISSION_ACTIONS } from "@/data/staffDesignData";
import { Panel, PanelHeader, IconTile, Pill, PrimaryButton, GhostButton, Stagger, Rise, roleTone, selectTriggerCls } from "./staffUi";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const modIcons = { Dashboard: LayoutDashboard, Orders: ClipboardList, Tables: Armchair, Menu: UtensilsCrossed, Inventory: Boxes, Customers: Users, Staff: UserCog, Reports: BarChart3, Settings: SettingsIcon };
const modTone = { Dashboard: "orange", Orders: "blue", Tables: "violet", Menu: "amber", Inventory: "emerald", Customers: "sky", Staff: "indigo", Reports: "rose", Settings: "stone" };
const actionMeta = { view: { icon: Eye, label: "View" }, create: { icon: PlusCircle, label: "Create" }, edit: { icon: Pencil, label: "Edit" }, delete: { icon: Trash2, label: "Delete" }, export: { icon: Download, label: "Export" } };
const TOTAL = PERMISSION_MODULES.length * PERMISSION_ACTIONS.length;
const checkCls = "data-checked:border-primary-500 data-checked:bg-primary-500";

export default function PermissionsTab() {
  const [saved, setSaved] = React.useState(initialPermissionMatrix);
  const [draft, setDraft] = React.useState(initialPermissionMatrix);
  const [role, setRole] = React.useState("Manager");
  const [justSaved, setJustSaved] = React.useState(false);

  const roles = Object.keys(draft);
  const current = draft[role];
  const dirty = JSON.stringify(current) !== JSON.stringify(saved[role]);
  const enabled = PERMISSION_MODULES.reduce((s, m) => s + PERMISSION_ACTIONS.filter((a) => current[m][a]).length, 0);

  const edit = (fn) => { setJustSaved(false); setDraft((d) => ({ ...d, [role]: fn(d[role]) })); };
  const toggle = (mod, act) => edit((r) => ({ ...r, [mod]: { ...r[mod], [act]: !r[mod][act] } }));
  const toggleRow = (mod) => edit((r) => { const next = !PERMISSION_ACTIONS.every((a) => r[mod][a]); return { ...r, [mod]: PERMISSION_ACTIONS.reduce((acc, a) => ({ ...acc, [a]: next }), {}) }; });
  const toggleColumn = (act) => edit((r) => { const next = !PERMISSION_MODULES.every((m) => r[m][act]); return PERMISSION_MODULES.reduce((acc, m) => ({ ...acc, [m]: { ...r[m], [act]: next } }), {}); });
  const reset = () => { setJustSaved(false); setDraft((d) => ({ ...d, [role]: saved[role] })); };
  const apply = () => { setSaved((s) => ({ ...s, [role]: draft[role] })); setJustSaved(true); };

  return (
    <Stagger className="space-y-5">
      <Rise>
        <Panel className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <IconTile icon={ShieldCheck} tone={roleTone[role] || "orange"} size="lg" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Select Role</p>
                <Select value={role} onValueChange={(v) => { setRole(v); setJustSaved(false); }}>
                  <SelectTrigger aria-label="Select role" className={`${selectTriggerCls} mt-1 w-48`}><SelectValue /></SelectTrigger>
                  <SelectContent>{roles.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="min-w-44">
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold"><span className="text-muted-foreground">Access granted</span><span className="text-primary-600">{enabled}/{TOTAL}</span></div>
                <div className="h-2.5 w-52 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-primary-400 to-amber-400 transition-all duration-300" style={{ width: `${(enabled / TOTAL) * 100}%` }} /></div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {justSaved && <Pill tone="emerald"><Check className="h-3 w-3" /> Changes applied</Pill>}
              {dirty && <GhostButton onClick={reset} className="h-10 px-4 text-xs"><RotateCcw className="h-3.5 w-3.5" /> Reset</GhostButton>}
              <PrimaryButton onClick={apply} disabled={!dirty} className="h-10 text-xs">Apply Changes</PrimaryButton>
            </div>
          </div>
        </Panel>
      </Rise>

      <Rise>
        <Panel className="overflow-hidden">
          <PanelHeader art="none" icon={ShieldCheck} title={`${role} permissions`} subtitle="Tick a column or module name to switch a whole group at once." />
          <div className="overflow-x-auto">
            <Table className="w-full min-w-[640px] text-sm">
              <TableHeader>
                <TableRow className="bg-slate-50/80 dark:bg-slate-800/50">
                  <TableHead className="whitespace-normal px-5 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Module</TableHead>
                  {PERMISSION_ACTIONS.map((a) => {
                    const { icon: AIcon, label } = actionMeta[a];
                    return (
                      <TableHead key={a} className="whitespace-normal px-4 py-3 text-center">
                        <Button variant="ghost" type="button" onClick={() => toggleColumn(a)} title={`Toggle all ${label}`} className="h-auto border-0 justify-start inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground transition hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-500/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20">
                          <AIcon className="h-3.5 w-3.5" /> {label}
                        </Button>
                      </TableHead>
                    );
                  })}
                </TableRow>
              </TableHeader>
              <TableBody>
                {PERMISSION_MODULES.map((mod, i) => {
                  const MIcon = modIcons[mod];
                  const full = PERMISSION_ACTIONS.every((a) => current[mod][a]);
                  return (
                    <TableRow key={mod} className={`border-t border-slate-100 transition-colors hover:bg-primary-50/40 dark:border-slate-800 dark:hover:bg-slate-800/60 ${i % 2 ? "bg-slate-50/40 dark:bg-slate-800/20" : ""}`}>
                      <TableCell className="whitespace-normal px-5 py-3">
                        <Button variant="ghost" type="button" onClick={() => toggleRow(mod)} className="h-auto border-0 justify-start flex items-center gap-3 rounded-xl text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20" title={full ? "Revoke all" : "Grant all"}>
                          <IconTile icon={MIcon} tone={modTone[mod]} size="sm" />
                          <span className="font-semibold text-foreground dark:text-slate-200">{mod}</span>
                          {full && <Pill tone="emerald">Full</Pill>}
                        </Button>
                      </TableCell>
                      {PERMISSION_ACTIONS.map((a) => (
                        <TableCell key={a} className="whitespace-normal px-4 py-3 text-center">
                          <Checkbox checked={current[mod][a]} onCheckedChange={() => toggle(mod, a)} aria-label={`${role} can ${a} ${mod}`} className={`h-5 w-5 rounded-md ${checkCls}`} />
                        </TableCell>
                      ))}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </Panel>
      </Rise>
    </Stagger>
  );
}
