import { Controller } from "react-hook-form";
import { BellRing, ShieldAlert } from "lucide-react";
import { DesignSection, ToggleRow, FieldBox, SelectField } from "../DesignKit";
import { SelectFieldOption } from "@/components/ui/select-field";

export function SecurityAlertsSection({ control, className = "" }) {
  return (
    <DesignSection
      index={7}
      icon={BellRing}
      art={BellRing}
      art2={ShieldAlert}
      title="Real-Time Security Incident Alerts"
      desc="Configure automated notifications for critical security events and policy violations."
      className={className}
    >
      <div className="space-y-3">
        <ToggleRow control={control} name="alertUnrecognizedLogin" tone="orange" title="New Device Login" desc="Alert on new IP login." />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ToggleRow control={control} name="alertPasswordChange" tone="orange" title="Password Changes" desc="Alert on key updates." />
          <ToggleRow control={control} name="alertIpMismatch" tone="orange" title="IP Mismatch Alert" desc="Flag location jumps." />
        </div>
        <FieldBox label="Incident Notification Dispatch Channel" htmlFor="alertChannel">
          <Controller name={"alertChannel"} control={control} render={({ field: f }) => (
<SelectField id="alertChannel" value={String(f.value ?? "")} onChange={f.onChange}>
            <SelectFieldOption value="email_sms">Email + SMS Push</SelectFieldOption>
            <SelectFieldOption value="email_only">Email Only</SelectFieldOption>
            <SelectFieldOption value="webhook">Security Webhook Endpoint</SelectFieldOption>
          </SelectField>
)} />
        </FieldBox>
      </div>
    </DesignSection>
  );
}

export default SecurityAlertsSection;
