import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionPage, Stagger, StaggerItem } from "@/components/common/motion";
import PageHeader from "@/components/pages/user/shared/PageHeader";
import ProfileCard from "@/components/pages/user/profile/ProfileCard";
import ProfileHighlights from "@/components/pages/user/profile/ProfileHighlights";
import ProfileTabs from "@/components/pages/user/profile/ProfileTabs";
import SavedAddresses from "@/components/pages/user/profile/SavedAddresses";

/** /dashboard/user/profile — identity card, highlights, tabbed details (info / security / preferences / activity) and addresses. */
export default function UserProfile() {
  const [tab, setTab] = useState("personal");

  // "Edit Profile" jumps to the form and puts the cursor in the name field.
  const editProfile = () => {
    setTab("personal");
    setTimeout(() => {
      const el = document.getElementById("p-name");
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus();
    }, 260);
  };

  return (
    <MotionPage className="space-y-5">
      <PageHeader
        crumb="Profile"
        title="My"
        accent="Profile"
        subtitle="View and manage your personal information, security, and preferences."
        actions={
          <Button variant="outline" onClick={editProfile} className="h-11 gap-2 rounded-xl border-primary/60 bg-card px-5 text-sm font-semibold text-foreground shadow-sm hover:bg-primary-50">
            <Pencil className="size-4" />Edit Profile
          </Button>
        }
      />

      <div className="grid items-start gap-5 lg:grid-cols-[330px_minmax(0,1fr)]">
        <Stagger stagger={0.08}>
          <StaggerItem><ProfileCard /></StaggerItem>
        </Stagger>
        <Stagger stagger={0.08} className="min-w-0 space-y-4">
          <StaggerItem><ProfileHighlights /></StaggerItem>
          <StaggerItem><ProfileTabs value={tab} onChange={setTab} /></StaggerItem>
          <StaggerItem><SavedAddresses /></StaggerItem>
        </Stagger>
      </div>
    </MotionPage>
  );
}
