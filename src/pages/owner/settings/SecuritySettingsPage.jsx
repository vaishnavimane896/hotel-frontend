import { useState } from "react";
import { useForm } from "react-hook-form";
import { 
  ShieldCheck,
  KeyRound,
  Monitor,
  Lock,
  Activity,
  EyeOff,
  Bell,
  FileText } from "lucide-react";
import {
  PageHero,
  TabsBar,
  PrimaryButton } from "@/components/pages/owner/settings/DesignKit";
import { useToast } from "@/components/pages/owner/settings/settingsUi";

import GeneralSecurityPoliciesSection from "@/components/pages/owner/settings/security/GeneralSecurityPoliciesSection";
import AuthenticationSettingsSection from "@/components/pages/owner/settings/security/AuthenticationSettingsSection";
import SessionDevicesSection from "@/components/pages/owner/settings/security/SessionDevicesSection";
import LoginSecuritySection from "@/components/pages/owner/settings/security/LoginSecuritySection";
import SecurityAuditLogSection from "@/components/pages/owner/settings/security/SecurityAuditLogSection";
import DataPrivacySection from "@/components/pages/owner/settings/security/DataPrivacySection";
import SecurityAlertsSection from "@/components/pages/owner/settings/security/SecurityAlertsSection";

const navTabs = [
  { id: "general", label: "General Policies", icon: ShieldCheck },
  { id: "auth", label: "2FA & Auth", icon: KeyRound },
  { id: "sessions", label: "Active Sessions", icon: Monitor },
  { id: "login-guard", label: "Brute-Force Guard", icon: Lock },
  { id: "audit-logs", label: "Audit Logs", icon: Activity },
  { id: "privacy", label: "Data Privacy", icon: EyeOff },
  { id: "alerts", label: "Security Alerts", icon: Bell },
];

const initialSessions = [];

const auditLogs = [];

export default function SecuritySettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [sessions, setSessions] = useState(initialSessions);
  const { show, Toast } = useToast();

  const { register, handleSubmit, control } = useForm({
    defaultValues: {
      securityEnforcementLevel: "high",
      ipWhitelisting: false,
      allowedIpAddresses: "192.168.1.1, 10.0.0.1",

      requireTwoFactor: true,
      authMethod: "sms",
      passwordMinLength: "12",
      passwordExpiryDays: "90",

      sessionTimeoutMinutes: "15",
      maxConcurrentSessions: "3",

      maxFailedAttempts: "5",
      lockoutDurationMinutes: "30",
      enableCaptcha: true,

      dataRetentionDays: "365",
      maskSensitiveData: true,

      alertUnrecognizedLogin: true,
      alertPasswordChange: true,
      alertIpMismatch: true,
      alertChannel: "email_sms" } });

  const onSubmit = (data) => {
    console.log("Security Settings Saved:", { ...data, sessions });
    show("Security policies saved");
  };

  const terminateSession = (id) =>
    setSessions((prev) => prev.filter((s) => s.id !== id));
  const revokeOthers = () => setSessions((prev) => prev.filter((s) => s.current));

  const on = (id) => activeTab === "all" || activeTab === id;
  const span = "xl:col-span-2";

  return (
    <div className="w-full space-y-4">
      <Toast />

      <PageHero
        icon={ShieldCheck}
        title="Security"
        subtitle="Protect your restaurant data with advanced security policies, authentication, and device control."
        art={Lock}
      />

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
            Save Security Policies
          </PrimaryButton>
        }
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {on("general") && (
          <GeneralSecurityPoliciesSection control={control} register={register} />
        )}
        {on("auth") && (
          <AuthenticationSettingsSection control={control} register={register} />
        )}
        {on("sessions") && (
          <SessionDevicesSection
            register={register}
            activeSessions={sessions}
            onTerminate={terminateSession}
            onRevokeAll={revokeOthers}
          />
        )}

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {on("login-guard") && (
            <LoginSecuritySection control={control} register={register} className={span} />
          )}
          {on("audit-logs") && (
            <SecurityAuditLogSection auditLogs={auditLogs} className={span} />
          )}
          {on("privacy") && (
            <DataPrivacySection control={control} register={register} className={span} />
          )}
          {on("alerts") && (
            <SecurityAlertsSection control={control} register={register} className={span} />
          )}
        </div>
      </form>
    </div>
  );
}
