import { Shield, ShieldCheck, Network } from "lucide-react";
import {
  DesignSection,
  ToggleRow,
  FieldBox,
  SelectField,
  TextInput } from "../DesignKit";
import { SelectFieldOption } from "@/components/ui/select-field";

export function GeneralSecurityPoliciesSection({ control, register, className = "" }) {
  return (
    <DesignSection
      index={1}
      icon={Shield}
      art={ShieldCheck}
      art2={Network}
      title="General Security Policies"
      desc="Set global environment restrictions and network boundary protections."
      className={className}
    >
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <FieldBox label="System Hardening Level" htmlFor="securityEnforcementLevel">
            <SelectField
              id="securityEnforcementLevel"
              icon={Shield}
              {...register("securityEnforcementLevel")}
            >
              <SelectFieldOption value="standard">Standard</SelectFieldOption>
              <SelectFieldOption value="high">High</SelectFieldOption>
              <SelectFieldOption value="strict">Strict (PCI-DSS)</SelectFieldOption>
            </SelectField>
          </FieldBox>

          <ToggleRow
            control={control}
            name="ipWhitelisting"
            icon={Shield}
            iconTile
            tone="orange"
            title="Enable IP Whitelisting"
            desc="Restrict access to trusted static IPs."
            className="h-full"
          />
        </div>

        <FieldBox label="Allowed IP Addresses (Comma separated)" htmlFor="allowedIpAddresses">
          <TextInput
            id="allowedIpAddresses"
            placeholder="192.168.1.1, 10.0.0.1"
            {...register("allowedIpAddresses")}
          />
        </FieldBox>
      </div>
    </DesignSection>
  );
}

export default GeneralSecurityPoliciesSection;
