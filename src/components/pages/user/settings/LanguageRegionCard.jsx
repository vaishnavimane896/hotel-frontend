import { Globe } from "lucide-react";
import { Label } from "@/components/ui/label";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import { LANGUAGES, REGIONS } from "@/data/user/userSettingsData";
import { useAccountStore } from "@/context/user/userAccountStore";
import { useUserStore } from "@/context/user/userDashboardStore";

export default function LanguageRegionCard() {
  const { language, region } = useAccountStore((s) => s.language);
  const setLanguage = useAccountStore((s) => s.setLanguage);
  const change = (patch, label) => { setLanguage(patch); useUserStore.getState().showToast(`${label} updated`); };

  return (
    <SectionCard id="settings-language" icon={Globe} title="Language & Region" description="Set your preferred language and region.">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="language" className="text-[13px] font-medium text-slate-700">Language</Label>
          <SelectField id="language" value={language} onChange={(e) => change({ language: e.target.value }, "Language")} className="h-11 rounded-xl border-border bg-card">
            {LANGUAGES.map((l) => <SelectFieldOption key={l} value={l}>{l}</SelectFieldOption>)}
          </SelectField>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="region" className="text-[13px] font-medium text-slate-700">Region</Label>
          <SelectField id="region" value={region} onChange={(e) => change({ region: e.target.value }, "Region")} className="h-11 rounded-xl border-border bg-card">
            {REGIONS.map((r) => <SelectFieldOption key={r} value={r}>{r}</SelectFieldOption>)}
          </SelectField>
        </div>
      </div>
    </SectionCard>
  );
}
