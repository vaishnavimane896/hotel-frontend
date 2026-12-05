import { LayoutGrid, Grid3x3, Armchair, CalendarClock, Palette } from "lucide-react";
import { ModulePage, Card, InputField, ToggleLine, ToggleCard, useSet } from "@/components/pages/owner/settings/settingsUi";
import { Label } from "@/components/ui/label";

const TABS = [{ id: "g", label: "General", icon: LayoutGrid }, { id: "fl", label: "Floor Layout", icon: Grid3x3 }, { id: "ty", label: "Table Types", icon: Armchair }, { id: "re", label: "Reservations", icon: CalendarClock }];

function General() {
  const [f, set] = useSet({ cap: "4", comb: true, colors: true, rel: "30", a: "#22C55E", o: "#EF4444", r: "#3B82F6", c: "#F59E0B", x: "#6B7280" });
  const S = [["a", "Available"], ["o", "Occupied"], ["r", "Reserved"], ["c", "Cleaning"], ["x", "Out of Service"]];
  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <Card icon={Grid3x3} title="Table Configuration">
        <InputField label="Default Table Capacity" value={f.cap} onChange={set("cap")} suffix="people" type="number" min="1" />
        <div className="my-2 divide-y divide-slate-100"><ToggleLine label="Allow Table Combination" checked={f.comb} onChange={set("comb")} /><ToggleLine label="Show Table Status Colors" checked={f.colors} onChange={set("colors")} /></div>
        <InputField label="Auto Release After (minutes)" value={f.rel} onChange={set("rel")} type="number" min="0" />
      </Card>
      <Card icon={Palette} title="Table Status Colors"><ul className="space-y-1">{S.map(([k, n]) => (
        <li key={k} className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-slate-50"><Label className="relative cursor-pointer"><span className="block h-4 w-4 rounded-full ring-2 ring-white" style={{ background: f[k], boxShadow: `0 0 0 1px ${f[k]}` }} /><input type="color" aria-label={`${n} color`} value={f[k]} onChange={(e) => set(k)(e.target.value)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" /></Label><span className="text-xs font-semibold">{n}</span></li>))}</ul>
        <p className="mt-2 text-[11px] text-muted-foreground">Tap a dot to change its colour.</p></Card>
    </div>
  );
}
export default function TablesSettingsPage() {
  return <ModulePage icon={LayoutGrid} art={Armchair} title="Table Settings" subtitle="Configure table management, floor layout, and table preferences." tabs={TABS}
    render={(t) => t === "g" ? <General /> :
      <ToggleCard icon={LayoutGrid} title={TABS.find((x) => x.id === t).label} desc="Options for this section." items={[["a", "Enable", "", 1], ["b", "Snap tables to grid", "", 1], ["c", "Show table numbers", "", 1]]} />} />;
}
