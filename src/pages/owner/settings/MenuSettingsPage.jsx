import { UtensilsCrossed, Image, Eye, LayoutGrid, Tag, ShieldAlert, Plus, SlidersHorizontal } from "lucide-react";
import { ModulePage, Card, ToggleLine, SelectField, ToggleCard, useSet } from "@/components/pages/owner/settings/settingsUi";
import hero from "@/assets/hero-menu.jpg";

const TABS = [{ id: "g", label: "General", icon: UtensilsCrossed }, { id: "disp", label: "Item Display", icon: Eye }, { id: "cat", label: "Categories", icon: LayoutGrid }, { id: "av", label: "Availability", icon: Tag }, { id: "al", label: "Allergens", icon: ShieldAlert }];

function General() {
  const [f, set] = useSet({ img: true, desc: true, price: true, cat: true, oos: false, view: "Grid View", per: "12", dcat: "All Categories" });
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card icon={Eye} title="Menu Display Settings"><div className="divide-y divide-slate-100">
        <ToggleLine label="Show Item Images" checked={f.img} onChange={set("img")} />
        <ToggleLine label="Show Item Descriptions" checked={f.desc} onChange={set("desc")} />
        <ToggleLine label="Show Prices" checked={f.price} onChange={set("price")} />
        <ToggleLine label="Show Category Images" checked={f.cat} onChange={set("cat")} />
        <ToggleLine label="Show Out of Stock Items" checked={f.oos} onChange={set("oos")} />
      </div></Card>
      <Card icon={SlidersHorizontal} title="Default View"><div className="space-y-4">
        <SelectField label="Menu View Type" value={f.view} onChange={set("view")} options={["Grid View", "List View", "Compact"]} />
        <SelectField label="Items per Page" value={f.per} onChange={set("per")} options={["8", "12", "24"]} />
        <SelectField label="Default Category" value={f.dcat} onChange={set("dcat")} options={["All Categories", "Starters", "Mains", "Drinks"]} />
      </div></Card>
      <Card title="Preview">
        <div className="overflow-hidden rounded-xl border border-border">
          {f.img && <img src={hero} alt="Digital menu hero banner preview" className="h-36 w-full object-cover" />}
          <div className="flex items-end justify-between p-3">
            <div><p className="text-sm font-bold">Paneer Tikka</p>{f.desc && <p className="text-[11px] text-muted-foreground">Smoky cottage cheese, mint chutney</p>}{f.price && <p className="text-sm font-extrabold text-primary">₹330</p>}</div>
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white"><Plus className="h-4 w-4" /></span>
          </div>
        </div>
      </Card>
    </div>
  );
}
export default function MenuSettingsPage() {
  return <ModulePage icon={UtensilsCrossed} art={UtensilsCrossed} title="Menu Settings" subtitle="Configure menu display, item settings, and category preferences." tabs={TABS}
    render={(t) => t === "g" ? <General /> :
      <ToggleCard icon={Image} title={TABS.find((x) => x.id === t).label} desc="Fine-tune this part of your menu." items={[["a", "Enable this section", "", 1], ["b", "Show badges (new, popular)", "", 1], ["c", "Allow staff to edit on POS", "", 0]]} />} />;
}
