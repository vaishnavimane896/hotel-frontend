import { Lock, Shield, ShieldCheck } from "lucide-react";
import { DesignSection, ToggleRow, FieldBox, TextInput } from "../DesignKit";

export function LoginSecuritySection({ control, register, className = "" }) {
  return (
    <DesignSection
      index={4}
      icon={Lock}
      art={Lock}
      art2={ShieldCheck}
      title="Login Security & Brute-Force Throttling"
      desc="Prevent unauthorized login attempts with rate limiting, lockouts, and CAPTCHA checks."
      className={className}
    >
      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <FieldBox label="Max Failed Login Attempts" htmlFor="maxFailedAttempts">
            <TextInput id="maxFailedAttempts" type="number" min="0" {...register("maxFailedAttempts")} />
          </FieldBox>
          <FieldBox label="Account Lockout Duration (Minutes)" htmlFor="lockoutDurationMinutes">
            <TextInput id="lockoutDurationMinutes" type="number" min="0" {...register("lockoutDurationMinutes")} />
          </FieldBox>
        </div>
        <ToggleRow
          control={control}
          name="enableCaptcha"
          icon={Shield}
          iconTile
          tint
          tone="orange"
          title="Enable reCAPTCHA / Cloudflare Turnstile on Public Forms"
          desc="Protect login and sensitive forms from automated attacks."
        />
      </div>
    </DesignSection>
  );
}

export default LoginSecuritySection;
