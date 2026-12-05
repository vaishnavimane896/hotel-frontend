import { Controller } from "react-hook-form";
import { KeyRound, ShieldCheck, Fingerprint, Lock } from "lucide-react";
import {
  DesignSection,
  ToggleRow,
  InlineBox,
  InlineNumberField,
  SelectField } from "../DesignKit";
import { SelectFieldOption } from "@/components/ui/select-field";

export function PinAuthSecuritySection({ control, register, className = "" }) {
  return (
    <DesignSection
      index={3}
      icon={KeyRound}
      art={ShieldCheck}
      art2={Fingerprint}
      title="Login, PIN & Authentication Security"
      desc="Configure advanced security rules, staff PIN length, and session behavior."
      className={className}
    >
      <div className="space-y-3">
        <ToggleRow
          control={control}
          name="enforceTwoFactor"
          icon={Lock}
          iconTile
          title="Enforce Two-Factor Authentication (2FA)"
          desc="Require additional verification for manager and admin accounts."
        />
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          <InlineBox label="Terminal Access PIN Length" htmlFor="pinLength">
            <Controller name={"pinLength"} control={control} render={({ field: f }) => (
<SelectField id="pinLength" value={String(f.value ?? "")} onChange={f.onChange}>
              <SelectFieldOption value="4">4</SelectFieldOption>
              <SelectFieldOption value="6">6</SelectFieldOption>
            </SelectField>
)} />
          </InlineBox>
          <InlineNumberField register={register} name="sessionTimeoutMinutes" label="Idle Timeout (Minutes)" />
          <InlineNumberField register={register} name="maxFailedLoginAttempts" label="Max Failed PIN Attempts" />
        </div>
      </div>
    </DesignSection>
  );
}

export default PinAuthSecuritySection;
