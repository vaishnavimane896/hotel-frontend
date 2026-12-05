"use client";

import * as React from "react";
import {
  UserCheck,
  LayoutGrid,
  Users,
  UserPlus,
  ShieldCheck,
  KeyRound,
  Activity as ActivityIcon,
  BarChart3,
  Settings as SettingsIcon,
} from "lucide-react";
import {
  initialStaffMembers,
  initialActivityLogs,
} from "@/data/staffDesignData";
import { Button } from "@/components/ui/button";
import HeroBanner, { heroPrimaryBtn, heroPrimaryStyle } from "@/components/common/HeroBanner";
import ScrollableTabNav from "@/components/common/ScrollableTabNav";
import OverviewTab from "@/components/pages/owner/staff/OverviewTab";
import MembersTab from "@/components/pages/owner/staff/MembersTab";
import AddStaffTab from "@/components/pages/owner/staff/AddStaffTab";
import RolesTab from "@/components/pages/owner/staff/RolesTab";
import PermissionsTab from "@/components/pages/owner/staff/PermissionsTab";
import ActivityTab from "@/components/pages/owner/staff/ActivityTab";
import AnalyticsTab from "@/components/pages/owner/staff/AnalyticsTab";
import StaffSettingsTab from "@/components/pages/owner/staff/StaffSettingsTab";
import { usePersistentCollection } from "@/lib/usePersistentCollection";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutGrid },
  { id: "members", label: "Members", icon: Users },
  { id: "add-staff", label: "Add Staff", icon: UserPlus },
  { id: "roles", label: "Roles", icon: ShieldCheck },
  { id: "permissions", label: "Permissions", icon: KeyRound },
  { id: "activity", label: "Activity", icon: ActivityIcon },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: SettingsIcon },
];

const u = (id) => `https://images.unsplash.com/${id}?w=900&q=80`;

// Every tab gets its own banner, like the design.
const heroes = {
  members: {
    title: "Team Members",
    subtitle: "View, manage, and organize all staff members.",
    image: u("photo-1577219491135-ce391730fb2c"),
  },
  "add-staff": {
    title: "Add New Staff",
    subtitle: "Create a new staff member and assign role and permissions.",
    image: u("photo-1414235077428-338989a2e8c0"),
  },
  roles: {
    title: "Manage Roles",
    subtitle: "Create and manage staff roles with specific access levels.",
    image: u("photo-1556910103-1c02745aae4d"),
  },
  permissions: {
    title: "Access Permissions",
    subtitle: "Control what each role can access and manage.",
    image: u("photo-1559339352-11d035aa65de"),
  },
  activity: {
    title: "Activity Logs",
    subtitle: "Track all staff activities and system changes.",
    image: u("photo-1600565193348-f74bd3c7ccdf"),
  },
  analytics: {
    title: "Staff Analytics",
    subtitle: "Insights and metrics to understand your team better.",
    image: u("photo-1552566626-52f8b828add9"),
  },
  settings: {
    title: "Staff Settings",
    subtitle: "Configure staff management preferences and policies.",
    image: u("photo-1517248135467-4c7edcad34c4"),
  },
};

export default function StaffPage() {
  const [activeTab, setActiveTab] = React.useState("overview");
  const [members, setMembers] = usePersistentCollection("staff", initialStaffMembers);
  const [activityLogs, setActivityLogs] = usePersistentCollection("staff-activity", initialActivityLogs);

  const handleAddMember = (newMember) => {
    setMembers((prev) => [newMember, ...prev]);
    setActivityLogs((prev) => [
      {
        id: Date.now(),
        time: new Date().toLocaleString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        staff: "Owner",
        type: "staff",
        details: `New staff member added (${newMember.name})`,
        ip: "-",
      },
      ...prev,
    ]);
    setActiveTab("members");
  };

  const hero = heroes[activeTab];

  return (
    <main className="sec-scope max-w-6xl mx-auto p-3 sm:p-4 space-y-4">
      {activeTab === "overview" ? (
        <HeroBanner
          eyebrow={`STAFF MANAGEMENT · ${members.length} MEMBERS`}
          title="Build a Team That Shines"
          subtitle="Centralized directory for personnel records, access policies, and audit logs."
          image={u("photo-1556910103-1c02745aae4d")}
          actions={
            <Button
              type="button"
              onClick={() => setActiveTab("add-staff")}
              className={heroPrimaryBtn}
              style={heroPrimaryStyle}
            >
              <UserCheck className="h-4 w-4" /> Add Staff
            </Button>
          }
        />
      ) : (
        <HeroBanner
          key={activeTab}
          eyebrow="STAFF MANAGEMENT"
          title={hero.title}
          subtitle={hero.subtitle}
          image={hero.image}
        />
      )}

      <ScrollableTabNav tabs={tabs} activeTab={activeTab} onChange={setActiveTab} showAllOptions={false} />

      <div className="pt-1">
        {activeTab === "overview" && <OverviewTab members={members} />}
        {activeTab === "members" && (
          <MembersTab members={members} onAddStaff={() => setActiveTab("add-staff")} />
        )}
        {activeTab === "add-staff" && (
          <AddStaffTab
            nextId={members.reduce((max, member) => Math.max(max, Number(String(member.id || "").replace(/\D/g, "")) || 0), 0) + 1}
            onAddMember={handleAddMember}
            onCancel={() => setActiveTab("members")}
          />
        )}
        {activeTab === "roles" && <RolesTab members={members} />}
        {activeTab === "permissions" && <PermissionsTab />}
        {activeTab === "activity" && <ActivityTab logs={activityLogs} members={members} />}
        {activeTab === "analytics" && <AnalyticsTab members={members} />}
        {activeTab === "settings" && <StaffSettingsTab />}
      </div>
    </main>
  );
}
