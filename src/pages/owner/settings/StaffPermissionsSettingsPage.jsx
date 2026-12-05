import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import {
  Save,
  Users,
  Sliders,
  KeyRound,
  Lock,
  Activity,
  ShieldCheck,
  ClipboardList,
  FileText } from "lucide-react";
import {
  PageHero,
  TabsBar,
  PrimaryButton } from "@/components/pages/owner/settings/DesignKit";
import { useToast } from "@/components/pages/owner/settings/settingsUi";

import GeneralStaffRulesSection from "@/components/pages/owner/settings/staff-permissions/GeneralStaffRulesSection";
import RolesPermissionMatrixSection from "@/components/pages/owner/settings/staff-permissions/RolesPermissionMatrixSection";
import PinAuthSecuritySection from "@/components/pages/owner/settings/staff-permissions/PinAuthSecuritySection";
import ManagerOverrideWorkflowsSection from "@/components/pages/owner/settings/staff-permissions/ManagerOverrideWorkflowsSection";
import StaffAuditLogsSection from "@/components/pages/owner/settings/staff-permissions/StaffAuditLogsSection";
import { Button } from "@/components/ui/button";

const navTabs = [
  { id: "general", label: "General Rules", icon: ShieldCheck },
  { id: "roles", label: "Permissions Matrix", icon: KeyRound },
  { id: "pin", label: "PIN & Security", icon: Lock },
  { id: "overrides", label: "Manager Overrides", icon: Sliders },
  { id: "logs", label: "Audit Logs", icon: Activity },
];

const auditLogs = [
  {
    id: "LOG-1001",
    timestamp: "2026-08-21 09:15",
    user: "Alex Brown (Manager)",
    action: "Approved 15% Refund",
    ip: "192.168.1.50",
    status: "Success" },
  {
    id: "LOG-1002",
    timestamp: "2026-08-21 09:47",
    user: "Sam Chen (Cashier)",
    action: "Attempted Void without PIN",
    ip: "192.168.1.56",
    status: "Failed" },
  {
    id: "LOG-1003",
    timestamp: "2026-08-21 10:12",
    user: "System Security",
    action: "Role 'WaitStaff' updated",
    ip: "10.0.2.15",
    status: "Success" },
];

export default function StaffPermissionsSettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [selectedRole, setSelectedRole] = useState("Manager");
  const { show, Toast } = useToast();

  const { register, handleSubmit, control } = useForm({
    defaultValues: {
      autoClockOutHours: "12",
      requireManagerPinForVoid: true,
      allowSelfScheduleView: true,

      permissions: {
        Manager: {
          accessPOS: true,
          viewReports: true,
          processRefunds: true,
          manageInventory: true,
          editStaff: true },
        Cashier: {
          accessPOS: true,
          viewReports: false,
          processRefunds: false,
          manageInventory: false,
          editStaff: false },
        KitchenStaff: {
          accessPOS: false,
          viewReports: false,
          processRefunds: false,
          manageInventory: true,
          editStaff: false } },

      enforceTwoFactor: false,
      pinLength: "4",
      sessionTimeoutMinutes: "30",
      maxFailedLoginAttempts: "5",

      approvalRules: [
        { triggerEvent: "Discount > 20%", requiredRole: "Manager", actionType: "PIN Entry" },
        { triggerEvent: "Order Voiding", requiredRole: "Store Owner", actionType: "Remote Approval" },
      ] } });

  const {
    fields: approvalFields,
    append: appendApproval,
    remove: removeApproval } = useFieldArray({ control, name: "approvalRules" });

  const onSubmit = (data) => {
    console.log("Staff & Security Settings Saved:", data);
    show("Staff settings saved");
  };

  const on = (id) => activeTab === "all" || activeTab === id;

  return (
    <div className="w-full space-y-4">
      <Toast />

      <PageHero
        icon={Users}
        title="Staff & Roles"
        subtitle="Manage team access, permissions, and security settings for your restaurant."
        art={ShieldCheck}
      />

      {/* Tabs + save */}
      <TabsBar
        tabs={navTabs}
        active={activeTab}
        onChange={setActiveTab}
        right={
          <PrimaryButton
            icon={FileText}
            onClick={handleSubmit(onSubmit)}
            className="self-start lg:self-auto"
          >
            Save Staff Rules
          </PrimaryButton>
        }
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {on("general") && (
          <GeneralStaffRulesSection control={control} register={register} />
        )}
        {on("roles") && (
          <RolesPermissionMatrixSection
            control={control}
            selectedRole={selectedRole}
            setSelectedRole={setSelectedRole}
          />
        )}
        {on("pin") && (
          <PinAuthSecuritySection control={control} register={register} />
        )}
        {on("overrides") && (
          <ManagerOverrideWorkflowsSection
            control={control}
            register={register}
            approvalFields={approvalFields}
            appendApproval={appendApproval}
            removeApproval={removeApproval}
          />
        )}
        {on("logs") && <StaffAuditLogsSection auditLogs={auditLogs} />}

        {/* Bottom CTA banner */}
        <div className="flex flex-col gap-3 overflow-hidden rounded-2xl border border-primary-200/70 bg-gradient-to-r from-primary-100 via-primary-50 to-primary-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/80 text-primary-500 shadow-sm">
              <ClipboardList className="h-6 w-6" />
            </span>
            <div>
              <p className="text-[13px] font-bold text-foreground">
                Keep your staff management secure and efficient.
              </p>
              <p className="text-[11px] text-slate-600">
                Review permissions regularly to ensure the safety of your
                restaurant operations.
              </p>
            </div>
          </div>
          <Button variant="ghost"
            type="submit"
            className="border-0 flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-5 text-xs font-bold text-white transition hover:brightness-105"
            style={{
              background: "linear-gradient(180deg, #6090ff, #2d5bff)",
              boxShadow: "0 8px 18px -8px rgba(45,91,255,0.7)" }}
          >
            <Save className="h-4 w-4" /> Save Security &amp; Permission Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
