import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { MotionPage, Stagger, StaggerItem } from "@/components/common/motion";
import SettingsNav from "@/components/pages/user/settings/SettingsNav";
import AccountPreferences from "@/components/pages/user/settings/AccountPreferences";
import SecurityCard from "@/components/pages/user/settings/SecurityCard";
import NotificationPrefsCard from "@/components/pages/user/settings/NotificationPrefsCard";
import LanguageRegionCard from "@/components/pages/user/settings/LanguageRegionCard";
import DeleteAccountCard from "@/components/pages/user/settings/DeleteAccountCard";
import ProfilePictureCard from "@/components/pages/user/settings/ProfilePictureCard";
import AccountStatusCard from "@/components/pages/user/settings/AccountStatusCard";
import AppearanceCard from "@/components/pages/user/settings/AppearanceCard";
import PrivacyCard from "@/components/pages/user/settings/PrivacyCard";

/** /dashboard/user/settings — section nav, then two columns of cards. Most toggles save instantly. */
export default function UserSettings() {
  const { hash } = useLocation();
  // deep links like /settings#settings-notifications scroll to that card
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" }), 350);
  }, [hash]);

  return (
    <MotionPage>
      <Stagger stagger={0.07} className="space-y-4">
        <StaggerItem>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Settings</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage your account preferences, security settings and app preferences.</p>
        </StaggerItem>
        <StaggerItem>
          <div className="grid items-start gap-4 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_minmax(0,380px)]">
            <SettingsNav />
            <div className="min-w-0 space-y-4">
              <AccountPreferences />
              <SecurityCard />
              <NotificationPrefsCard />
              <LanguageRegionCard />
              <DeleteAccountCard />
            </div>
            <div className="min-w-0 space-y-4 lg:col-start-2 xl:col-start-auto">
              <ProfilePictureCard />
              <AccountStatusCard />
              <AppearanceCard />
              <PrivacyCard />
            </div>
          </div>
        </StaggerItem>
      </Stagger>
    </MotionPage>
  );
}
