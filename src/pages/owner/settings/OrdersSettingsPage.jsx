import { ClipboardList, Hash, Utensils, ShoppingBag, Bike, Globe, ChefHat, Workflow } from "lucide-react";
import { ModulePage, Card, InputField, ToggleLine, ToggleCard, useSet } from "@/components/pages/owner/settings/settingsUi";
import { Switch } from "@/components/ui/switch";

const TABS = [{ id: "g", label: "General", icon: ClipboardList }, { id: "kot", label: "KOT Settings", icon: ChefHat }, { id: "flow", label: "Order Flow", icon: Workflow }, { id: "online", label: "Online Orders", icon: Globe }];

function General() {
  const [f, set] = useSet({ prefix: "ORD", start: "1001", auto: true, cancel: true, table: false, dine: true, take: true, del: true, online: true });
  const T = [["dine", Utensils, "Dine In", "Allow dine-in", "bg-primary-500"], ["take", ShoppingBag, "Takeaway", "Allow takeaway", "bg-emerald-500"], ["del", Bike, "Delivery", "Allow delivery", "bg-red-500"]];
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card icon={Hash} title="Order Number Format">
        <div className="grid grid-cols-2 gap-4"><InputField label="Prefix" value={f.prefix} onChange={set("prefix")} /><InputField label="Starting Number" value={f.start} onChange={set("start")} /></div>
        <div className="mt-4 rounded-xl bg-slate-100 px-4 py-3"><p className="text-[10px] text-muted-foreground">Preview</p><p className="text-lg font-extrabold text-foreground">{f.prefix}{f.start}</p></div>
        <div className="mt-2 divide-y divide-slate-100">
          <ToggleLine label="Auto Assign Order Number" checked={f.auto} onChange={set("auto")} />
          <ToggleLine label="Allow Order Cancellation" checked={f.cancel} onChange={set("cancel")} />
          <ToggleLine label="Require Table Selection" checked={f.table} onChange={set("table")} />
        </div>
      </Card>
      <div className="space-y-4">
        <Card icon={ClipboardList} title="Order Type Settings">
          <div className="grid grid-cols-3 gap-3">
            {T.map(([k, I, n, d, bg]) => (
              <div key={k} className={`rounded-xl border p-3 text-center transition ${f[k] ? "border-primary-200 bg-primary-50/40" : "border-border"}`}>
                <span className={`mx-auto flex h-9 w-9 items-center justify-center rounded-lg text-white ${bg}`}><I className="h-4 w-4" /></span>
                <p className="mt-2 text-xs font-bold">{n}</p><p className="text-[10px] text-muted-foreground">{d}</p>
                <Switch checked={!!f[k]} onCheckedChange={() => set(k)(!f[k])} aria-label={n} className="mt-2 data-checked:bg-primary data-unchecked:bg-slate-300" />
              </div>))}
          </div>
        </Card>
        <Card><ToggleLine label="Online Orders" hint="Enable online ordering" checked={f.online} onChange={set("online")} /></Card>
      </div>
    </div>
  );
}

export default function OrdersSettingsPage() {
  return <ModulePage icon={ClipboardList} art={ClipboardList} title="Order Settings" subtitle="Configure order preferences, ticket numbers, and kitchen ordering options." tabs={TABS}
    render={(t) => t === "g" ? <General /> :
      t === "kot" ? <ToggleCard icon={ChefHat} title="KOT Settings" desc="Kitchen order ticket behaviour." items={[["a", "Print KOT automatically", "Send ticket when order is confirmed", 1], ["b", "Group items by station", "Bar and kitchen get separate tickets", 1], ["c", "Show table number on KOT", "", 1]]} /> :
      t === "flow" ? <ToggleCard icon={Workflow} title="Order Flow" desc="How orders move through your kitchen." items={[["a", "Auto-confirm new orders", "", 0], ["b", "Notify waiter when ready", "", 1], ["c", "Require payment before closing", "", 1]]} /> :
      <ToggleCard icon={Globe} title="Online Orders" desc="Accept orders from your digital menu." items={[["a", "Accept online orders", "", 1], ["b", "Auto-accept within prep time", "", 0], ["c", "Pause when kitchen is busy", "", 0]]} />} />;
}
