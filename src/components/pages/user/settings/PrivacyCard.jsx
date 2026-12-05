import { ShieldCheck } from "lucide-react";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import ToggleRows from "./ToggleRows";
import { PRIVACY_PREFS } from "@/data/user/userSettingsData";
import { useAccountStore } from "@/context/user/userAccountStore";

export default function PrivacyCard() {
  const values = useAccountStore((s) => s.privacy);
  const set = useAccountStore((s) => s.setPrivacy);
  return (
    <SectionCard id="settings-privacy" icon={ShieldCheck} title="Privacy" description="Manage your privacy and data settings.">
      <ToggleRows compact items={PRIVACY_PREFS} values={values} onChange={set} />
    </SectionCard>
  );
}
