import React, { useState } from "react";
import { useMenuItems } from "@/api/menuApi";
import { useOrders } from "@/api/ordersApi";
import ScrollableTabNav from "@/components/common/ScrollableTabNav";
import { useToast } from "@/components/pages/owner/settings/settingsUi";
import { TABS } from "@/components/pages/owner/settings/digital-menu/digitalMenuConfig";
import { Hero } from "@/components/pages/owner/settings/digital-menu/DigitalMenuUi";
import { Branding, General } from "@/components/pages/owner/settings/digital-menu/GeneralBrandingTabs";
import { QRTab } from "@/components/pages/owner/settings/digital-menu/QRTab";
import {
  Guest,
  Layout,
  SelfOrdering,
  TablePay,
} from "@/components/pages/owner/settings/digital-menu/OrderingTabs";
import { Analytics, SEO, Schedule } from "@/components/pages/owner/settings/digital-menu/ScheduleSeoAnalyticsTabs";

/* ───────────────────────── page ───────────────────────── */
export default function DigitalMenuSettings() {
  const [tab, setTab] = useState("general");
  const { show, Toast } = useToast();
  const { data: menuData } = useMenuItems();
  const { data: ordersData } = useOrders();
  const menuItems = React.useMemo(() => menuData || [], [menuData]);
  const orders = React.useMemo(() => ordersData || [], [ordersData]);
  const body = {
    general: <General show={show} menuItems={menuItems} />, branding: <Branding />, qr: <QRTab show={show} />, layout: <Layout menuItems={menuItems} show={show} />,
    self: <SelfOrdering />, table: <TablePay show={show} />, guest: <Guest />, schedule: <Schedule />,
    seo: <SEO show={show} />, analytics: <Analytics orders={orders} />,
  }[tab];
  return (
    <div className="sec-scope mx-auto max-w-7xl space-y-4 pb-8">
      <Toast />
      <Hero tab={tab} onSave={() => show("Preferences saved")} />
      <ScrollableTabNav tabs={TABS} activeTab={tab} onChange={setTab} />
      {body}
    </div>
  );
}