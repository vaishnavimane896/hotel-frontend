import { Button } from "@/components/ui/button";
import {
  Card,
  Divider,
  Stat,
  asImage,
} from "@/components/pages/owner/settings/digital-menu/DigitalMenuUi";
import {
  Copy,
  Globe,
  Image as ImageIcon,
  Languages,
  Layers,
  Link2,
  Lock,
  Palette,
  Plus,
  Radio,
  TrendingUp,
  Upload,
  Utensils,
  X,
} from "lucide-react";
import {
  Field,
  InputField,
  Outline,
  SelectField,
  ToggleLine,
} from "@/components/pages/owner/settings/settingsUi";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import heroImg from "@/assets/hero-menu.jpg";
import { useImagePicker } from "@/components/common/useImagePicker";
import { usePersistedSetting, usePersistedSettings } from "@/components/pages/owner/settings/digital-menu/usePersistedSettings";
import { useState } from "react";

/* ───────────────────────── 1. General & Access ───────────────────────── */
export function General({ show, menuItems }) {
  const [f, set] = usePersistedSettings("general", { pub: false, otp: false, multi: true });
  const [langs, setLangs] = usePersistedSetting("languages", ["English", "Hindi", "Marathi"]);
  const [adding, setAdding] = useState(false);
  const [nl, setNl] = useState("");
  const [def, setDef] = usePersistedSetting("default-language", "English");
  const [passcode, setPasscode] = usePersistedSetting("menu-passcode", "");
  const menuCategories = new Set(menuItems.map((item) => item.categoryName || item.category).filter(Boolean));
  const url = typeof window === "undefined" ? "" : `${window.location.origin}/menu`; // the public menu page
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat tone="green" label="Menu Status" value="Preview only" icon={Radio} />
        <Stat tone="violet" label="Total Categories" value={menuCategories.size} icon={Layers} />
        <Stat tone="orange" label="Total Menu Items" value={menuItems.length} icon={Utensils} />
        <Stat tone="blue" label="Daily QR Orders" value="Not tracked" icon={TrendingUp} />
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <Card icon={Link2} title="Menu Link" desc="Share this link or print it as a QR code.">
            <div className="flex items-center gap-2 rounded-xl border border-border bg-slate-50 px-3 py-2.5 text-xs">
              <Globe className="h-3.5 w-3.5 text-slate-400" /><span className="flex-1 font-medium text-slate-700">{url || "Public menu URL not configured yet"}</span>
              <Outline onClick={() => { if (!url) return show("A public menu URL is not configured yet."); navigator.clipboard.writeText(url); show("Link copied"); }}><Copy className="h-3 w-3" /> Copy</Outline>
            </div>
          </Card>
          <Card icon={Lock} title="Access Control" desc="Decide who can open your menu.">
            <Divider>
              <ToggleLine label="Public Access" hint="Allow customers to view menu" checked={f.pub} onChange={set("pub")} />
              <ToggleLine label="Require OTP / Passcode" hint="Guests must verify before viewing" checked={f.otp} onChange={set("otp")} />
            </Divider>
            {f.otp && <div className="mt-3"><InputField label="Passcode" value={passcode} onChange={(value) => setPasscode(String(value).replace(/\D/g, "").slice(0, 6))} placeholder="Enter 4-6 digit passcode" /></div>}
          </Card>
        </div>
        <Card icon={Languages} title="Multi-Language" desc="Let guests read the menu in their language.">
          <Divider>
            <ToggleLine label="Enable Multi-Language" hint="Show a language switcher on the menu" checked={f.multi} onChange={set("multi")} />
          </Divider>
          <div className="mt-2 grid gap-3 sm:grid-cols-1">
            <SelectField label="Default Language" value={def} onChange={setDef} options={langs} />
            <Field label="Supported Languages">
              <div className="flex flex-wrap items-center gap-2">
                {langs.map((l) => (
                  <span key={l} className="inline-flex items-center gap-1 rounded-full border border-border bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                    {l}{l !== def && <Button type="button" variant="ghost" size="icon-xs" className="h-4 w-4 rounded-full p-0 hover:bg-transparent" aria-label={`Remove ${l}`} onClick={() => setLangs(langs.filter((x) => x !== l))}><X className="h-3 w-3 text-slate-400 hover:text-red-500" /></Button>}
                  </span>
                ))}
                {adding ? (
                  <Input autoFocus value={nl} onChange={(e) => setNl(e.target.value)} placeholder="Language"
                    onKeyDown={(e) => { if (e.key === "Enter" && nl.trim() && !langs.includes(nl.trim())) { setLangs([...langs, nl.trim()]); setNl(""); setAdding(false); } }}
                    onBlur={() => setAdding(false)} className="h-7 w-28 text-xs" />
                ) : (
                  <Button type="button" variant="outline" size="xs" onClick={() => setAdding(true)} className="h-6 gap-1 rounded-full border-dashed border-primary-300 px-2.5 text-[11px] font-bold text-primary hover:bg-primary-50 hover:text-primary"><Plus className="h-3 w-3" /> Add</Button>
                )}
              </div>
            </Field>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ───────────────────────── 2. Branding ───────────────────────── */
export function Branding() {
  const [b, set] = usePersistedSettings("branding", { name: "Your Restaurant", tag: "", desc: "" });
  const [c, setC] = usePersistedSettings("brand-colors", { primary: "#FF6B00", secondary: "#FF9A3C", accent: "#FFB366", text: "#1F2937" });
  const [logoRaw, setLogo] = usePersistedSetting("brand-logo", "");
  const [favRaw, setFav] = usePersistedSetting("brand-favicon", "");
  const logo = asImage(logoRaw);
  const favicon = asImage(favRaw);
  const logoPicker = useImagePicker({ onApply: setLogo, title: "Edit Logo", applyLabel: "Apply Logo", keepTransparency: true });
  const favPicker = useImagePicker({ onApply: setFav, title: "Edit Favicon", description: "Pick the part of the image to use as the small browser-tab icon.", applyLabel: "Apply Favicon", keepTransparency: true });
  const colors = [["primary", "Primary Color"], ["secondary", "Secondary Color"], ["accent", "Accent Color"], ["text", "Text Color"]];
  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <Card icon={Palette} title="Brand Information" desc="Name, tagline and logo shown on your menu.">
        <div className="space-y-3.5">
          <InputField label="Restaurant Name" value={b.name} onChange={set("name")} />
          <InputField label="Tagline" value={b.tag} onChange={set("tag")} />
          <Field label="Description"><Textarea value={b.desc} onChange={(e) => set("desc")(e.target.value)} className="min-h-[72px] text-xs" /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Logo">
              <div className="flex items-center gap-3">
                <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-border bg-slate-50 text-[10px] font-extrabold text-slate-700">{logo ? <img src={logo} alt="Logo" className="h-full w-full object-contain" /> : <ImageIcon className="h-5 w-5 text-slate-300" />}</span>
                <div className="flex flex-col gap-1.5">
                  <Outline onClick={logoPicker.pick}><Upload className="h-3 w-3" /> {logo ? "Change Logo" : "Upload Logo"}</Outline>
                  {logo && <Button type="button" variant="ghost" size="xs" onClick={() => setLogo("")} className="justify-start text-[11px] font-bold text-red-500 hover:bg-red-50 hover:text-red-600">Remove</Button>}
                </div>
                {logoPicker.input}{logoPicker.dialog}
              </div>
              {logoPicker.error && <p role="alert" className="mt-1 text-[11px] font-medium text-rose-600">{logoPicker.error}</p>}
            </Field>
            <Field label="Favicon">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-primary text-white">{favicon ? <img src={favicon} alt="Favicon" className="h-full w-full object-cover" /> : <Utensils className="h-4 w-4" />}</span>
                <div className="flex flex-col gap-1.5">
                  <Outline onClick={favPicker.pick}><Upload className="h-3 w-3" /> {favicon ? "Change" : "Upload"}</Outline>
                  {favicon && <Button type="button" variant="ghost" size="xs" onClick={() => setFav("")} className="justify-start text-[11px] font-bold text-red-500 hover:bg-red-50 hover:text-red-600">Remove</Button>}
                </div>
                {favPicker.input}{favPicker.dialog}
              </div>
              {favPicker.error && <p role="alert" className="mt-1 text-[11px] font-medium text-rose-600">{favPicker.error}</p>}
            </Field>
          </div>
        </div>
      </Card>
      <div className="flex flex-col gap-5">
        <Card icon={Palette} title="Color & Theme" desc="Pick the colors guests will see.">
          <div className="grid gap-3 sm:grid-cols-2">
            {colors.map(([k, l]) => (
              <Field key={k} label={l}>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-2 py-1.5">
                  <Input type="color" value={c[k]} onChange={(e) => setC(k)(e.target.value)} className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0" aria-label={l} />
                  <span className="text-xs font-semibold uppercase text-slate-600">{c[k]}</span>
                </div>
              </Field>
            ))}
          </div>
        </Card>
        <Card icon={ImageIcon} title="Theme Preview">
          <div className="relative h-44 overflow-hidden rounded-xl">
            <img src={heroImg} alt="Digital menu hero banner preview" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
            <div className="relative flex h-full flex-col justify-end p-4 text-white">
              {logo && <img src={logo} alt="Restaurant logo" className="mb-2 h-10 w-10 rounded-lg bg-white/90 object-contain p-0.5" />}
              <h4 className="text-xl font-extrabold">{b.name}</h4>
              <p className="text-xs text-white/80">{b.tag}</p>
              <div className="mt-3 flex gap-2">
                <span className="rounded-full px-4 py-1.5 text-[11px] font-bold text-white" style={{ background: c.primary }}>View Menu</span>
                <span className="rounded-full border bg-card px-4 py-1.5 text-[11px] font-bold" style={{ color: c.primary, borderColor: c.primary }}>Our Specials</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
