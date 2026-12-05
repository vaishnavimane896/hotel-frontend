import { ShieldCheck, Lock } from "lucide-react";
import { NotifySection, ToggleRow } from "./NotifyUi";

export function SecurityAlertsSection({ control, className = "" }) {
  return (
    <NotifySection
      index={9}
      icon={ShieldCheck}
      art={ShieldCheck}
      art2={Lock}
      title="System Security Alerts"
      desc="Receive immediate alerts for key logins and discrepancies."
      className={className}
    >
      <div className="space-y-3">
        <ToggleRow control={control} name="notifyNewDeviceLogin" title="Unrecognized Device Login" desc="Alert when a new device or location is detected" />
        <ToggleRow control={control} name="notifyOfflineGateway" title="Gateway Offline Alert" desc="Alert when the payment gateway or POS goes offline" />
      </div>
    </NotifySection>
  );
}

export default SecurityAlertsSection;
