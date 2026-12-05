import { Controller } from "react-hook-form";
import { KeyRound, Lock, UserRound } from "lucide-react";
import {
  DesignSection,
  ToggleRow,
  FieldBox,
  SelectField,
  TextInput } from "../DesignKit";
import { SelectFieldOption } from "@/components/ui/select-field";

export function AuthenticationSettingsSection({ control, register, className = "" }) {
  return (
    <DesignSection
      index={2}
      icon={KeyRound}
      art={UserRound}
      art2={KeyRound}
      title="Authentication & Credential Strength"
      desc="Configure Two-Factor Authentication (2FA) and password complexity policies."
      className={className}
    >
      <div className="space-y-3">
        <ToggleRow
          control={control}
          name="requireTwoFactor"
          icon={Lock}
          iconTile
          tint
          tone="orange"
          title="Enforce Two-Factor Authentication (2FA)"
          desc="Mandatory 2FA verification for managers and sensitive system access."
        />

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <FieldBox label="Primary 2FA Method" htmlFor="authMethod">
            <Controller name={"authMethod"} control={control} render={({ field: f }) => (
<SelectField id="authMethod" value={String(f.value ?? "")} onChange={f.onChange}>
              <SelectFieldOption value="totp">Authenticator App (TOTP)</SelectFieldOption>
              <SelectFieldOption value="sms">SMS</SelectFieldOption>
              <SelectFieldOption value="email">Email</SelectFieldOption>
            </SelectField>
)} />
          </FieldBox>
          <FieldBox label="Min Password Length" htmlFor="passwordMinLength">
            <TextInput id="passwordMinLength" type="number" min="0" {...register("passwordMinLength")} />
          </FieldBox>
          <FieldBox label="Password Expiry (Days)" htmlFor="passwordExpiryDays">
            <TextInput id="passwordExpiryDays" type="number" min="0" {...register("passwordExpiryDays")} />
          </FieldBox>
        </div>
      </div>
    </DesignSection>
  );
}

export default AuthenticationSettingsSection;
