import { Bell } from "lucide-react";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import ToggleRows from "./ToggleRows";
import { NOTIFICATION_PREFS } from "@/data/user/userSettingsData";
import { useAccountStore } from "@/context/user/userAccountStore";

/** Toggles save instantly — there's no Save button for this card. */
export default function NotificationPrefsCard() {
  const values = useAccountStore((s) => s.notifications);
  const set = useAccountStore((s) => s.setNotification);
  return (
    <SectionCard id="settings-notifications" icon={Bell} title="Notification Preferences" description="Choose what notifications you want to receive.">
      <ToggleRows items={NOTIFICATION_PREFS} values={values} onChange={set} />
    </SectionCard>
  );
}
