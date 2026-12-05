import {
  Armchair,
  CreditCard,
  Download,
  Layers,
  LayoutGrid,
  ListFilter,
  Plus,
  QrCode,
  Search,
  Settings2,
  ShoppingBag,
  Smile,
  Star,
  Utensils,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, Choice, Divider } from "@/components/pages/owner/settings/digital-menu/DigitalMenuUi";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  InputField,
  Orange,
  SelectField,
  ToggleLine,
} from "@/components/pages/owner/settings/settingsUi";
import { Label } from "@/components/ui/label";
import { QR } from "@/components/pages/owner/settings/digital-menu/QRTab";
import { Textarea } from "@/components/ui/textarea";
import { usePersistedSetting, usePersistedSettings } from "@/components/pages/owner/settings/digital-menu/usePersistedSettings";
import { useState } from "react";

/* ───────────────────────── 4. Layout ───────────────────────── */
export function Layout({ menuItems, show }) {
  const [style, setStyle] = usePersistedSetting("layout-style", "tabs");
  const [f, set] = usePersistedSettings("layout-options", { search: true, catImg: true, itemImg: true });
  const [view, setView] = usePersistedSetting("layout-default-view", "All Categories");
  const [per, setPer] = usePersistedSetting("layout-items-per-page", "12");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...new Set(menuItems.map((item) => item.categoryName || item.category).filter(Boolean))];
  const visibleItems = menuItems.filter((item) => item.isAvailable !== false && (cat === "All" || (item.categoryName || item.category) === cat)).slice(0, Number(per));
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <div className="flex flex-col gap-5">
        <Card icon={LayoutGrid} title="Layout Style" desc="Horizontal category tabs at top.">
          <Choice value={style} onChange={setStyle} options={[{ id: "tabs", label: "Category Tabs", icon: ListFilter }, { id: "side", label: "Sidebar", icon: LayoutGrid }, { id: "grid", label: "Grid View", icon: LayoutGrid }, { id: "list", label: "List View", icon: Layers }]} />
        </Card>
        <Card icon={Settings2} title="Display Options" desc="Choose what shows on the menu.">
          <Divider>
            <ToggleLine label="Show Search Bar" checked={f.search} onChange={set("search")} />
            <ToggleLine label="Show Category Images" checked={f.catImg} onChange={set("catImg")} />
            <ToggleLine label="Show Item Images" checked={f.itemImg} onChange={set("itemImg")} />
          </Divider>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <SelectField label="Default View" value={view} onChange={setView} options={["All Categories", "Starters", "Main Course"]} />
            <SelectField label="Items per Page" value={per} onChange={setPer} options={["8", "12", "16", "24"]} />
          </div>
        </Card>
      </div>
        <Card art={null} icon={Smile} title="Menu Preview" right={<span className="text-[11px] font-bold text-slate-400">Preview only</span>}>
        {f.search && <div className="mb-3 flex items-center gap-2 rounded-lg border border-border bg-slate-50 px-3 py-2 text-xs text-slate-400"><Search className="h-3.5 w-3.5" /> Search dishes…</div>}
        <div className="mb-4 flex gap-1.5 overflow-x-auto">
          {cats.map((c) => <Button key={c} type="button" size="xs" variant="ghost" onClick={() => setCat(c)} className={`h-6 shrink-0 rounded-full px-3 text-[11px] font-bold ${cat === c ? "bg-primary text-white hover:bg-primary hover:text-white" : "bg-slate-100 text-slate-600"}`}>{c}</Button>)}
        </div>
        <div className="mb-2 flex items-center justify-between"><h4 className="text-base font-extrabold text-foreground">{cat === "All" ? "Menu Items" : cat}</h4><span className="text-[11px] font-bold text-slate-400">Preview only</span></div>
        <div className={style === "list" ? "space-y-2" : "grid grid-cols-3 gap-3"}>
          {visibleItems.map((item) => (
            <div key={item.id} className={`group rounded-2xl border border-slate-200/80 bg-card p-2.5 shadow-sm transition hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-md ${style === "list" ? "flex items-center gap-3" : "flex flex-col"}`}>
              {f.itemImg && <div className={`flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-50 to-amber-50 text-3xl ${style === "list" ? "h-14 w-14 shrink-0" : "h-20 w-full"}`}>{item.image ? <img src={item.image} alt={item.name} className="h-full w-full rounded-xl object-cover" /> : "🍽️"}</div>}
              <div className="min-w-0 flex-1">
                <p className="mt-2 truncate text-xs font-bold text-foreground">{item.name}</p>
                <p className="text-sm font-extrabold text-primary">₹{Number(item.price).toLocaleString("en-IN")}</p>
              </div>
              <Button type="button" size="xs" onClick={() => show("This is a menu preview; online ordering is not published yet.")} className={`mt-2 h-7 gap-1 rounded-lg bg-primary text-[11px] font-bold text-white shadow-sm transition hover:bg-primary hover:brightness-105 ${style === "list" ? "px-3" : "w-full"}`}><Plus className="h-3 w-3" /> Add</Button>
            </div>
          ))}
          {visibleItems.length === 0 && <p className="col-span-3 py-8 text-center text-xs text-slate-400">No available menu items in this category.</p>}
        </div>
      </Card>
    </div>
  );
}

/* ───────────────────────── 5. Self Ordering ───────────────────────── */
export function SelfOrdering() {
  const [f, set] = usePersistedSettings("self-ordering", { on: true, custom: true, notes: true, addons: true, tableNo: false, eta: true, allergen: true, name: true, phone: false, email: true, summary: true, thanks: true, reorder: true });
  const [types, setTypes] = usePersistedSetting("self-order-types", { dine: true, take: true, del: false });
  const T = (k, l) => <Label className="cursor-pointer text-xs font-semibold text-slate-700"><Checkbox checked={types[k]} onCheckedChange={(v) => setTypes((p) => ({ ...p, [k]: !!v }))} />{l}</Label>;
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <Card icon={ShoppingBag} title="Ordering Options" desc="What guests can do when ordering.">
        <Divider>
          <ToggleLine label="Enable Self Ordering" checked={f.on} onChange={set("on")} />
          <ToggleLine label="Allow Item Customization" checked={f.custom} onChange={set("custom")} />
          <ToggleLine label="Enable Special Instructions" checked={f.notes} onChange={set("notes")} />
          <ToggleLine label="Allow Add-ons" checked={f.addons} onChange={set("addons")} />
          <ToggleLine label="Require Table Number" checked={f.tableNo} onChange={set("tableNo")} />
          <ToggleLine label="Show Estimated Time" checked={f.eta} onChange={set("eta")} />
          <ToggleLine label="Show Allergens Information" checked={f.allergen} onChange={set("allergen")} />
        </Divider>
      </Card>
      <div className="flex flex-col gap-5">
        <Card icon={Layers} title="Order Flow"><Field label="Order Type Options"><div className="flex flex-wrap gap-5 pt-1">{T("dine", "Dine In")}{T("take", "Takeaway")}{T("del", "Delivery")}</div></Field></Card>
        <Card icon={Smile} title="Customer Details"><Divider>
          <ToggleLine label="Name Required" checked={f.name} onChange={set("name")} />
          <ToggleLine label="Phone Number Required" checked={f.phone} onChange={set("phone")} />
          <ToggleLine label="Email (Optional)" checked={f.email} onChange={set("email")} />
        </Divider></Card>
        <Card icon={Star} title="After Order"><Divider>
          <ToggleLine label="Show Order Summary" checked={f.summary} onChange={set("summary")} />
          <ToggleLine label="Show Thank You Message" checked={f.thanks} onChange={set("thanks")} />
          <ToggleLine label="Enable Reorder Option" checked={f.reorder} onChange={set("reorder")} />
        </Divider></Card>
      </div>
    </div>
  );
}

/* ───────────────────────── 6. Table & Pay ───────────────────────── */
export function TablePay({ show }) {
  const [f, set] = usePersistedSettings("table-pay", { tOrd: true, noLogin: true, instr: false, online: true, cash: true, upi: true, card: true });
  const [fmt, setFmt] = usePersistedSetting("table-number-format", "T-{number}");
  const [total, setTotal] = usePersistedSetting("table-count", "20");
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <div className="flex flex-col gap-5">
        <Card icon={Armchair} title="Table Ordering" desc="Let guests order from their table.">
          <Divider>
            <ToggleLine label="Enable Table Ordering" checked={f.tOrd} onChange={set("tOrd")} />
            <ToggleLine label="Allow Menu Access without Login" checked={f.noLogin} onChange={set("noLogin")} />
            <ToggleLine label="Show Table QR Instructions" checked={f.instr} onChange={set("instr")} />
          </Divider>
          <div className="mt-3 grid gap-3 sm:grid-cols-2"><InputField label="Table Number Format" value={fmt} onChange={setFmt} /><InputField label="Total Tables" value={total} onChange={setTotal} type="number" /></div>
        </Card>
        <Card icon={CreditCard} title="Payment Options"><Divider>
          <ToggleLine label="Enable Online Payment" checked={f.online} onChange={set("online")} />
          <ToggleLine label="Cash on Delivery" checked={f.cash} onChange={set("cash")} />
          <ToggleLine label="UPI Payment" checked={f.upi} onChange={set("upi")} />
          <ToggleLine label="Card Payment" checked={f.card} onChange={set("card")} />
        </Divider></Card>
      </div>
      <Card icon={QrCode} title="Table QR Preview" desc="Visual preview only; a scannable table QR needs a published order URL.">
        <div className="flex flex-col items-center rounded-xl bg-primary-50/60 py-6">
          <div className="rounded-2xl border border-primary-200 bg-card p-5 text-center shadow-lg">
            <span className="mx-auto mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white"><Utensils className="h-3.5 w-3.5" /></span>
            <p className="text-xs font-bold text-slate-700">Your Restaurant</p>
            <QR seed={5} size="h-40 w-40" />
            <p className="text-2xl font-extrabold text-foreground">Table 5</p>
            <p className="text-[11px] font-semibold text-slate-600">Scan to Order & Pay</p>
            <p className="text-[10px] text-slate-400">Dine In • Enjoy Your Meal</p>
          </div>
          <Orange className="mt-5" onClick={() => show("Table QR downloaded")}><Download className="h-3.5 w-3.5" /> Download Table QR</Orange>
        </div>
      </Card>
    </div>
  );
}

/* ───────────────────────── 7. Guest Experience ───────────────────────── */
export function Guest() {
  const [f, set] = usePersistedSettings("guest-display", { img: true, desc: true, price: true, rate: false, pop: true, veg: true, allergen: true });
  const [m, setM] = usePersistedSettings("guest-messages", { welcome: "Welcome! Explore our menu and enjoy your meal.", thanks: "Thank you for your order!", footer: "We look forward to serving you again." });
  const rows = [["img", "Show Food Images"], ["desc", "Show Item Descriptions"], ["price", "Show Prices"], ["rate", "Show Ratings"], ["pop", "Show Popular Items Badge"], ["veg", "Show Vegetarian/Non-Vegetarian"], ["allergen", "Show Allergens"]];
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <Card icon={Smile} title="Menu Display" desc="Choose what guests see on each item."><Divider>{rows.map(([k, l]) => <ToggleLine key={k} label={l} checked={f[k]} onChange={set(k)} />)}</Divider></Card>
      <Card icon={Smile} title="Customer Experience" desc="Messages shown to your guests.">
        <div className="space-y-3.5">
          <Field label="Welcome Message"><Textarea value={m.welcome} onChange={(e) => setM("welcome")(e.target.value)} className="min-h-[72px] text-xs" /></Field>
          <Field label="Thank You Message"><Textarea value={m.thanks} onChange={(e) => setM("thanks")(e.target.value)} className="min-h-[72px] text-xs" /></Field>
          <Field label="Footer Text"><Textarea value={m.footer} onChange={(e) => setM("footer")(e.target.value)} className="min-h-[60px] text-xs" /></Field>
        </div>
      </Card>
    </div>
  );
}
