import { useState } from "react";
import { Printer, HardDrive, Activity, Database, SlidersHorizontal, Cpu } from "lucide-react";
import { Hero, PillTabs, Status } from "@/components/pages/owner/settings/settingsUi";
import ReceptionPrintingTab from "@/components/pages/owner/settings/system/ReceptionPrintingTab";
import DeviceManagementTab from "@/components/pages/owner/settings/system/DeviceManagementTab";
import SystemStatusTab from "@/components/pages/owner/settings/system/SystemStatusTab";
import DataStorageTab from "@/components/pages/owner/settings/system/DataStorageTab";

const TABS = [
  { id: "printing", label: "Reception & Printing", icon: Printer, t: "System & Hardware", d: "Configure thermal receipt printers, POS terminal diagnostics, and database backup routines." },
  { id: "devices", label: "Device Management", icon: HardDrive, t: "Device Management", d: "Manage and organize all devices connected to your restaurant system." },
  { id: "status", label: "System Status", icon: Activity, t: "System Status", d: "Monitor system health, connectivity, and service status in real-time." },
  { id: "storage", label: "Data & Storage", icon: Database, t: "Data & Storage", d: "Manage database backups, storage usage, and data maintenance." },
];

export default function SystemSettingsPage() {
  const [active, setActive] = useState("printing");
  const tab = TABS.find((x) => x.id === active);
  return (
    <div className="sec-scope mx-auto max-w-7xl space-y-5 pb-8">
      <Hero icon={SlidersHorizontal} art={Cpu} title={tab.t} subtitle={tab.d} badge={active === "printing" && <Status>Online</Status>} />
      <PillTabs tabs={TABS} active={active} onChange={setActive} />
      {active === "printing" && <ReceptionPrintingTab />}
      {active === "devices" && <DeviceManagementTab />}
      {active === "status" && <SystemStatusTab />}
      {active === "storage" && <DataStorageTab />}
    </div>
  );
}
