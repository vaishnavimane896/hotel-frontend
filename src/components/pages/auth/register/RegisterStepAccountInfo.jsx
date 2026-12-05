import { motion } from "motion/react";
import { ArrowRight, Check, Mail, Phone, ShieldCheck, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AuthField,
  PasswordField,
  BRAND_BTN,
} from "@/components/pages/auth/AuthFormKit";
import { cn } from "@/lib/utils";

// Column order: left column first, then right column
const REQUIREMENTS = [
  ["length", "8+ chars"],
  ["lowercase", "Lowercase"],
  ["uppercase", "Uppercase"],
  ["number", "Number"],
];

export default function RegisterStepAccountInfo({
  formData,
  handleChange,
  handleNext,
  passwordCriteria,
  isPasswordValid,
  doPasswordsMatch,
}) {
  const showMismatch = formData.confirmPassword && !doPasswordsMatch;

  return (
    <form onSubmit={handleNext} className="space-y-3">
      <h3 className="text-xs font-bold uppercase tracking-wider text-primary-600">
        Personal Information
      </h3>

      <div className="grid gap-3 sm:grid-cols-2">
        <AuthField id="firstName" label="First Name" icon={User} placeholder="John"
          autoComplete="given-name" value={formData.firstName} onChange={handleChange} required />
        <AuthField id="lastName" label="Last Name" icon={User} placeholder="Doe"
          autoComplete="family-name" value={formData.lastName} onChange={handleChange} required />
      </div>

      <AuthField id="email" type="email" label="Email Address" icon={Mail}
        placeholder="john@example.com" autoComplete="email"
        value={formData.email} onChange={handleChange} required />

      <AuthField id="phone" type="tel" label="Phone Number" icon={Phone}
        placeholder="+91 98765 43210" autoComplete="tel"
        value={formData.phone} onChange={handleChange} required />

      <div className="grid gap-3 sm:grid-cols-2">
        <PasswordField id="password" label="Password" placeholder="••••••••"
          autoComplete="new-password" value={formData.password} onChange={handleChange} required />
        <PasswordField id="confirmPassword" label="Confirm Password" placeholder="••••••••"
          autoComplete="new-password" value={formData.confirmPassword} onChange={handleChange} required />
      </div>

      {showMismatch && (
        <motion.p
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: [0, -4, 4, -2, 0] }}
          transition={{ duration: 0.35 }}
          className="text-xs font-medium text-red-600"
          role="alert"
        >
          Passwords don't match.
        </motion.p>
      )}

      <div className="flex items-center gap-4 rounded-xl bg-primary-50/70 px-4 py-3">
        <ShieldCheck className="h-7 w-7 shrink-0 text-primary-600" strokeWidth={1.75} />
        <p className="w-24 shrink-0 text-[11px] font-bold uppercase leading-snug tracking-wide text-slate-700">
          Password requirements:
        </p>
        <div className="grid flex-1 grid-flow-col grid-rows-2 gap-x-8 gap-y-1.5">
          {REQUIREMENTS.map(([key, label]) => {
            const ok = passwordCriteria[key];
            return (
              <span
                key={key}
                className={cn(
                  "flex items-center gap-2 text-sm transition-colors",
                  ok ? "font-semibold text-slate-800" : "text-slate-500"
                )}
              >
                <motion.span
                  initial={false}
                  animate={{ scale: ok ? [1, 1.35, 1] : 1 }}
                  transition={{ duration: 0.3 }}
                  className={ok ? "text-primary-600" : "text-slate-300"}
                >
                  <Check className="h-4 w-4" strokeWidth={3} />
                </motion.span>
                {label}
              </span>
            );
          })}
        </div>
      </div>

      <Button
        type="submit"
        disabled={!isPasswordValid || !doPasswordsMatch}
        className={cn(BRAND_BTN, "group uppercase tracking-wide")}
      >
        Next: Restaurant Info
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Button>
    </form>
  );
}
