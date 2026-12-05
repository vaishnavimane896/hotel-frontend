import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import {
  Save,
  Bell,
  BellRing,
  Sliders,
  Send,
  ShoppingBag,
  Calendar,
  Table2,
  CreditCard,
  Package,
  Users,
  ShieldCheck,
  UserCheck } from "lucide-react";
import { PageHero, TabsBar, PrimaryButton } from "@/components/pages/owner/settings/DesignKit";
import { useToast } from "@/components/pages/owner/settings/settingsUi";

import GeneralNotificationSection from "@/components/pages/owner/settings/notification/GeneralNotificationSection";
import OrderNotificationsSection from "@/components/pages/owner/settings/notification/OrderNotificationsSection";
import ReservationNotificationsSection from "@/components/pages/owner/settings/notification/ReservationNotificationsSection";
import TableAlertsSection from "@/components/pages/owner/settings/notification/TableAlertsSection";
import PaymentAlertsSection from "@/components/pages/owner/settings/notification/PaymentAlertsSection";
import InventoryAlertsSection from "@/components/pages/owner/settings/notification/InventoryAlertsSection";
import StaffAlertsSection from "@/components/pages/owner/settings/notification/StaffAlertsSection";
import SecurityAlertsSection from "@/components/pages/owner/settings/notification/SecurityAlertsSection";
import NotificationChannelsSection from "@/components/pages/owner/settings/notification/NotificationChannelsSection";
import RecipientRulesSection from "@/components/pages/owner/settings/notification/RecipientRulesSection";

const navTabs = [
  { id: "general", label: "General Settings", icon: Sliders },
  { id: "channels", label: "Delivery Channels", icon: Send },
  { id: "orders", label: "Order Alerts", icon: ShoppingBag },
  { id: "reservations", label: "Reservation Alerts", icon: Calendar },
  { id: "tables", label: "Table Alerts", icon: Table2 },
  { id: "payments", label: "Payment Alerts", icon: CreditCard },
  { id: "inventory", label: "Inventory Alerts", icon: Package },
  { id: "staff", label: "Staff Alerts", icon: Users },
  { id: "security", label: "Security Alerts", icon: ShieldCheck },
  { id: "recipients", label: "Recipient Rules", icon: UserCheck },
];

/* ---------------- Page ---------------- */
export default function NotificationSettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const { show, Toast } = useToast();

  const { register, handleSubmit, control } = useForm({
    defaultValues: {
      enableNotifications: true,
      quietHoursEnabled: true,
      quietHoursStart: "23:00",
      quietHoursEnd: "08:00",

      notifyNewOrder: true,
      notifyOrderCanceled: true,
      notifyDelayedOrder: true,
      delayedOrderThresholdMinutes: "15",

      notifyNewReservation: true,
      notifyReservationCancellation: true,
      reservationReminderHoursBefore: "2",

      notifyTableNeedsCleaning: true,
      notifyTableIdleTooLong: true,
      idleTableMinutes: "10",

      notifyPaymentSuccess: false,
      notifyPaymentFailed: true,
      notifyRefundProcessed: true,

      notifyLowStock: true,
      notify86Item: true,

      notifyShiftStart: true,
      notifyShiftOvertime: true,

      notifyNewDeviceLogin: true,
      notifyOfflineGateway: true,

      channelPush: true,
      channelSms: true,
      channelEmail: true,
      channelPosSound: true,

      recipientRules: [
        { role: "Kitchen Manager", event: "low_stock", channel: "email" },
        { role: "Floor Supervisor", event: "delayed_order", channel: "push" },
      ] } });

  const {
    fields: recipientFields,
    append: appendRecipient,
    remove: removeRecipient } = useFieldArray({ control, name: "recipientRules" });

  const onSubmit = (data) => {
    console.log("Notification Settings Saved:", data);
    show("Notification preferences saved");
  };

  const show_ = (id) => activeTab === "all" || activeTab === id;
  // when a single tab is selected, let its card span the full width
  const span = "xl:col-span-2";

  return (
    <div className="w-full space-y-4">
      <Toast />
      <PageHero
        icon={Bell}
        art={BellRing}
        title="Notifications"
        subtitle="Configure alerts for critical events, orders, staff actions, and system activities."
      />

      {/* Sub tabs + save */}
      <TabsBar
        tabs={navTabs}
        active={activeTab}
        onChange={setActiveTab}
        right={
          <PrimaryButton icon={Save} onClick={handleSubmit(onSubmit)} className="self-start lg:self-auto">
            Save Preferences
          </PrimaryButton>
        }
      />

      {/* Sections */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {show_("general") && (
          <GeneralNotificationSection control={control} register={register} />
        )}

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {show_("channels") && (
            <NotificationChannelsSection control={control} className={span} />
          )}
          {show_("orders") && (
            <OrderNotificationsSection control={control} register={register} className={span} />
          )}
          {show_("reservations") && (
            <ReservationNotificationsSection control={control} register={register} className={span} />
          )}
          {show_("tables") && (
            <TableAlertsSection control={control} register={register} className={span} />
          )}
          {show_("payments") && (
            <PaymentAlertsSection control={control} className={span} />
          )}
          {show_("inventory") && (
            <InventoryAlertsSection control={control} className={span} />
          )}
          {show_("staff") && (
            <StaffAlertsSection control={control} className={span} />
          )}
          {show_("security") && (
            <SecurityAlertsSection control={control} className={span} />
          )}
        </div>

        {show_("recipients") && (
          <RecipientRulesSection
            control={control}
            register={register}
            recipientFields={recipientFields}
            appendRecipient={appendRecipient}
            removeRecipient={removeRecipient}
          />
        )}
      </form>
    </div>
  );
}
