import {
  BarChart3,
  CalendarClock,
  Clock,
  Globe,
  Link as LinkIcon,
  MessageCircle,
  Plus,
  QrCode,
  Search,
  Share2,
  Star,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  Divider,
  Facebook,
  Instagram,
  Stat,
} from "@/components/pages/owner/settings/digital-menu/DigitalMenuUi";
import { DAYS } from "@/components/pages/owner/settings/digital-menu/digitalMenuConfig";
import {
  Field,
  InputField,
  Orange,
  ToggleLine,
} from "@/components/pages/owner/settings/settingsUi";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import heroImg from "@/assets/hero-menu.jpg";
import { usePersistedSetting, usePersistedSettings } from "@/components/pages/owner/settings/digital-menu/usePersistedSettings";

export function Schedule() {
  const [hrs, setHrs] = usePersistedSetting("operating-hours", Object.fromEntries(DAYS.map((d) => [d, { on: true, open: d === "Sunday" ? "10:00" : "09:00", close: d === "Friday" || d === "Saturday" ? "00:00" : "23:00" }])));
  const upd = (d, k, v) => setHrs((p) => ({ ...p, [d]: { ...p[d], [k]: v } }));
  const [special, setSpecial] = usePersistedSetting("special-hours", []);
  const tm = "h-8 w-[104px] rounded-lg border border-border bg-card px-2 text-xs font-semibold text-slate-700 outline-none focus:border-primary disabled:opacity-40";
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.4fr_1fr]">
      <Card icon={Clock} title="Operating Hours" desc="When your digital menu accepts orders.">
        <div className="divide-y divide-slate-100">
          {DAYS.map((d) => (
            <div key={d} className="flex items-center gap-3 py-2.5">
              <span className="w-24 text-xs font-bold text-foreground">{d}</span>
              <Input type="time" value={hrs[d].open} disabled={!hrs[d].on} onChange={(e) => upd(d, "open", e.target.value)} className={tm} aria-label={`${d} opens`} />
              <span className="text-slate-400">–</span>
              <Input type="time" value={hrs[d].close} disabled={!hrs[d].on} onChange={(e) => upd(d, "close", e.target.value)} className={tm} aria-label={`${d} closes`} />
              <span className="ml-auto"><Switch checked={hrs[d].on} onCheckedChange={(v) => upd(d, "on", v)} aria-label={`${d} open`} /></span>
            </div>
          ))}
        </div>
      </Card>
      <Card art={null} icon={CalendarClock} title="Special Days" right={<Orange className="px-3 py-1.5" onClick={() => setSpecial([...special, ["New date", "New special day", "Custom Menu"]])}><Plus className="h-3 w-3" /> Add Special Day</Orange>}>
        <div className="space-y-2.5">
          {special.map(([date, name, tag], i) => (
            <div key={i} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/60 p-3">
              <div><p className="text-[11px] font-bold text-foreground">{date}</p><p className="text-[11px] text-muted-foreground">{name}</p></div>
              <span className={`rounded-md px-2 py-1 text-[10px] font-bold ${tag === "Closed" ? "bg-red-50 text-red-500" : "bg-primary-50 text-primary"}`}>{tag}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ───────────────────────── 9. SEO & Sharing ───────────────────────── */
export function SEO({ show }) {
  const [s, set] = usePersistedSettings("seo", { title: "Restaurant Menu", meta: "Explore our restaurant menu and current offerings.", index: false, share: true });
  const links = [[MessageCircle, "WhatsApp", "bg-emerald-500"], [Facebook, "Facebook", "bg-blue-600"], [Instagram, "Instagram", "bg-gradient-to-br from-pink-500 to-primary-400"], [LinkIcon, "Copy Link", "bg-slate-100 !text-slate-600"]];
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <Card icon={Search} title="SEO Settings" desc="How your menu appears in search results.">
        <div className="space-y-3.5">
          <InputField label="Page Title" value={s.title} onChange={set("title")} />
          <Field label="Meta Description"><Textarea value={s.meta} onChange={(e) => set("meta")(e.target.value)} className="min-h-[72px] text-xs" /></Field>
          <Field label="Menu URL"><div className="flex items-center gap-2 rounded-lg border border-border bg-slate-50 px-3 py-2 text-xs"><span className="flex-1 text-muted-foreground">Not published — no public domain configured</span><Button type="button" onClick={() => show("A public domain can be configured after a menu publishing service is connected.")} variant="ghost" size="xs" className="font-bold text-primary hover:bg-primary-50 hover:text-primary">Edit</Button></div></Field>
          <Divider>
            <ToggleLine label="Allow Search Engine Indexing" checked={s.index} onChange={set("index")} />
            <ToggleLine label="Enable Social Sharing" checked={s.share} onChange={set("share")} />
          </Divider>
        </div>
      </Card>
      <div className="flex flex-col gap-5">
        <Card icon={Share2} title="Social Preview">
          <div className="overflow-hidden rounded-xl border border-border">
            <img src={heroImg} alt="Digital menu hero banner preview" className="h-40 w-full object-cover" />
            <div className="bg-slate-50 p-3"><p className="text-xs font-extrabold text-foreground">{s.title}</p><p className="line-clamp-2 text-[11px] text-muted-foreground">{s.meta}</p><p className="mt-1 text-[10px] text-slate-400">Public link not published</p></div>
          </div>
        </Card>
        <Card icon={LinkIcon} title="Social Share Links">
          <div className="flex gap-3">
            {links.map(([I, l, bg]) => <Button key={l} type="button" size="icon-lg" aria-label={l} onClick={() => show(l === "Copy Link" ? "Link copied" : `${l} share ready`)} className={`h-12 w-12 rounded-xl text-white shadow-sm transition hover:-translate-y-0.5 hover:text-white ${bg}`}><I className="h-5 w-5" /></Button>)}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ───────────────────────── 10. Analytics ───────────────────────── */
export function Analytics({ orders }) {
  const [f, set] = usePersistedSettings("analytics-options", { ga: false, scans: true, clicks: true });
  const [id, setId] = usePersistedSetting("analytics-id", "");
  const itemTotals = new Map();
  orders.filter((order) => order.status !== "Cancelled").forEach((order) => order.items.forEach((item) => {
    itemTotals.set(item.name, (itemTotals.get(item.name) || 0) + Number(item.qty || item.quantity || 0));
  }));
  const topItem = [...itemTotals.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || "No order data";
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <Card icon={BarChart3} title="Tracking" desc="Measure visits, item clicks and conversions.">
        <Divider>
          <ToggleLine label="Enable Google Analytics 4" hint="Send page views and item interactions to GA4" checked={f.ga} onChange={set("ga")} />
          <ToggleLine label="Track QR Scans" checked={f.scans} onChange={set("scans")} />
          <ToggleLine label="Track Item Clicks" checked={f.clicks} onChange={set("clicks")} />
        </Divider>
        {f.ga && <div className="mt-3"><InputField label="GA4 Measurement ID" value={id} onChange={setId} placeholder="G-XXXXXXXXXX" /></div>}
      </Card>
      <div className="grid grid-cols-2 gap-4 self-start">
        <Stat tone="blue" label="QR Scans (7d)" value="Not tracked" icon={QrCode} />
        <Stat tone="orange" label="Menu Views" value="Not tracked" icon={Globe} />
        <Stat tone="violet" label="Most Ordered Dish" value={topItem} icon={Star} />
        <Stat tone="green" label="Conversion" value="Not tracked" icon={TrendingUp} />
      </div>
    </div>
  );
}
