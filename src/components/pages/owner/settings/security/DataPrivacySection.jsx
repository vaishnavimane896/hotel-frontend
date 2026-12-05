import { EyeOff, Database } from "lucide-react";
import { DesignSection, ToggleRow, FieldBox, TextInput } from "../DesignKit";

export function DataPrivacySection({ control, register, className = "" }) {
  return (
    <DesignSection
      index={6}
      icon={EyeOff}
      art={EyeOff}
      art2={Database}
      title="Data Protection & Privacy Governance"
      desc="Control customer PII masking, system log retention limits, and privacy compliance."
      className={className}
    >
      <div className="space-y-3">
        <ToggleRow
          control={control}
          name="maskSensitiveData"
          tone="orange"
          title="Mask Sensitive Customer PII"
          desc="Hide full credit card & phone numbers on receipt screens."
        />
        <FieldBox label="System Audit Data Retention (Days)" htmlFor="dataRetentionDays">
          <TextInput id="dataRetentionDays" type="number" min="0" {...register("dataRetentionDays")} />
        </FieldBox>
      </div>
    </DesignSection>
  );
}

export default DataPrivacySection;
