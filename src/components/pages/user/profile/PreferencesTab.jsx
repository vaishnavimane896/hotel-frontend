import { Globe, Mail, MessageSquare, Sun } from "lucide-react";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";
import { Switch } from "@/components/ui/switch";
import { useAccountStore } from "@/context/user/userAccountStore";
import { LANGUAGES, THEMES } from "@/data/user/userSettingsData";
import TabHeading from "./TabHeading";
import { Label } from "@/components/ui/label";

/** The most-used settings; the same values live in Settings. */
export default function PreferencesTab() {
  const language = useAccountStore((s) => s.language.language);
  const setLanguage = useAccountStore((s) => s.setLanguage);
  const theme = useAccountStore((s) => s.appearance.theme);
  const setAppearance = useAccountStore((s) => s.setAppearance);
  const channels = useAccountStore((s) => s.channels);
  const setChannel = useAccountStore((s) => s.setChannel);
  const sel = "h-12 rounded-xl border-border bg-card pl-11 pr-10 text-[14.5px] shadow-none";

  return (
    <div>
      <TabHeading title="Preferences" subtitle="Choose your language, theme and how we reach you." />
      <div className="grid gap-x-6 gap-y-4 md:grid-cols-2">
        <div>
          <Label htmlFor="pref-lang" className="mb-1.5 block text-[14px] font-medium leading-normal text-foreground">Language</Label>
          <div className="relative">
            <Globe className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-[18px] -translate-y-1/2 text-slate-600" aria-hidden="true" />
            <SelectField id="pref-lang" value={language} onChange={(e) => setLanguage({ language: e.target.value })} className={sel}>
              {LANGUAGES.map((l) => <SelectFieldOption key={l} value={l}>{l}</SelectFieldOption>)}
            </SelectField>
          </div>
        </div>
        <div>
          <Label htmlFor="pref-theme" className="mb-1.5 block text-[14px] font-medium leading-normal text-foreground">Theme</Label>
          <div className="relative">
            <Sun className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-[18px] -translate-y-1/2 text-slate-600" aria-hidden="true" />
            <SelectField id="pref-theme" value={theme} onChange={(e) => setAppearance({ theme: e.target.value })} className={sel}>
              {THEMES.map((t) => <SelectFieldOption key={t.id} value={t.id}>{t.label}</SelectFieldOption>)}
            </SelectField>
          </div>
        </div>
      </div>

      <ul className="mt-5 divide-y divide-slate-100 rounded-2xl border border-slate-200/70">
        {[["email", "Email notifications", "Order updates and receipts in your inbox.", Mail], ["sms", "SMS notifications", "Delivery alerts straight to your phone.", MessageSquare]].map(([k, label, sub, Icon]) => (
          <li key={k} className="flex items-center gap-4 p-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary-100 text-primary"><Icon className="size-5" aria-hidden="true" /></span>
            <div className="min-w-0 flex-1"><p id={`ch-${k}`} className="text-[15px] font-bold text-foreground">{label}</p><p className="text-[13px] text-muted-foreground">{sub}</p></div>
            <Switch checked={channels[k]} onCheckedChange={(v) => setChannel(k, v)} aria-labelledby={`ch-${k}`} />
          </li>
        ))}
      </ul>
    </div>
  );
}
