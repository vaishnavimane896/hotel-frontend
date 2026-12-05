import { useState } from "react";
import { BadgeCheck, CalendarDays, MapPin, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import { LOCATIONS } from "@/data/user/userSettingsData";
import { useAccountStore } from "@/context/user/userAccountStore";
import { useUserStore } from "@/context/user/userDashboardStore";
import { cn } from "@/lib/utils";

const GENDERS = [["male", "Male"], ["female", "Female"], ["other", "Other"]];
const inputCls = "h-11 rounded-xl border-border bg-card text-sm";

function VerifiedBadge() {
  return (
    <span className="pointer-events-none absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-700">
      <BadgeCheck className="size-3.5" />Verified
    </span>
  );
}

function Row({ id, label, error, children }) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center sm:gap-4">
      <Label htmlFor={id} className="text-[13px] font-medium text-slate-700">{label}</Label>
      <div>
        {children}
        {error ? <p role="alert" className="mt-1 text-xs font-medium text-rose-600">{error}</p> : null}
      </div>
    </div>
  );
}

/** Name, contact details, birthday, gender and default location. Save is enabled only when something changed. */
export default function AccountPreferences() {
  const saved = useAccountStore((s) => s.profile);
  const saveProfile = useAccountStore((s) => s.saveProfile);
  const [draft, setDraft] = useState(saved);
  const [tried, setTried] = useState(false);

  const set = (k) => (e) => setDraft((d) => ({ ...d, [k]: e.target.value }));
  const dirty = ["fullName", "phone", "dob", "gender", "location"].some((k) => draft[k] !== saved[k]);
  const phoneChanged = draft.phone !== saved.phone;

  const errors = {
    fullName: draft.fullName.trim().length < 2 ? "Enter your full name" : "",
    phone: draft.phone.replace(/\D/g, "").length < 10 ? "Enter a valid phone number" : "",
    dob: !draft.dob ? "Pick your date of birth" : new Date(draft.dob) > new Date() ? "Date of birth can't be in the future" : "",
  };

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    saveProfile({ fullName: draft.fullName.trim(), phone: draft.phone, dob: draft.dob, gender: draft.gender, location: draft.location, phoneVerified: phoneChanged ? false : saved.phoneVerified });
    setTried(false);
    useUserStore.getState().showToast(phoneChanged ? "Saved. Verify your new phone number to keep alerts on." : "Account preferences saved");
  };
  const show = (m) => (tried ? m : "");

  return (
    <SectionCard id="settings-account" icon={User} title="Account Preferences" description="Manage your basic account and app preferences.">
      <form onSubmit={submit} noValidate className="space-y-3.5">
        <Row id="full-name" label="Full Name" error={show(errors.fullName)}>
          <Input id="full-name" autoComplete="name" value={draft.fullName} onChange={set("fullName")} aria-invalid={!!show(errors.fullName)} className={inputCls} />
        </Row>
        <Row id="email" label="Email Address">
          <div className="relative">
            <Input id="email" value={draft.email} readOnly aria-readonly="true" className={cn(inputCls, "bg-slate-50 pr-28 text-muted-foreground")} />
            {draft.emailVerified ? <VerifiedBadge /> : null}
          </div>
        </Row>
        <Row id="phone" label="Phone Number" error={show(errors.phone)}>
          <div className="relative">
            <Input id="phone" type="tel" autoComplete="tel" value={draft.phone} onChange={set("phone")} aria-invalid={!!show(errors.phone)} className={cn(inputCls, "pr-28")} />
            {saved.phoneVerified && !phoneChanged ? <VerifiedBadge /> : null}
          </div>
        </Row>
        <Row id="dob" label="Date of Birth" error={show(errors.dob)}>
          <div className="relative">
            <Input id="dob" type="date" max={new Date().toISOString().slice(0, 10)} value={draft.dob} onChange={set("dob")} aria-invalid={!!show(errors.dob)} className={cn(inputCls, "pr-10")} />
            <CalendarDays className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          </div>
        </Row>
        <Row id="gender" label="Gender">
          <RadioGroup value={draft.gender} onValueChange={(v) => setDraft((d) => ({ ...d, gender: v }))} className="flex w-auto flex-wrap gap-x-6 gap-y-2" aria-label="Gender">
            {GENDERS.map(([v, l]) => (
              <Label key={v} className="cursor-pointer text-[13px] leading-normal font-medium text-slate-700">
                <RadioGroupItem value={v} />{l}
              </Label>
            ))}
          </RadioGroup>
        </Row>
        <Row id="location" label="Default Location">
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
            <SelectField id="location" value={draft.location} onChange={set("location")} className={cn(inputCls, "pl-10")}>
              {LOCATIONS.map((l) => <SelectFieldOption key={l} value={l}>{l}</SelectFieldOption>)}
            </SelectField>
          </div>
        </Row>
        <div className="flex items-center justify-end gap-3 pt-1">
          <AnimatePresence>
            {dirty ? (
              <motion.button type="button" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} onClick={() => { setDraft(saved); setTried(false); }} className="rounded-md text-[13px] font-semibold text-muted-foreground hover:text-slate-800">
                Discard
              </motion.button>
            ) : null}
          </AnimatePresence>
          <Button type="submit" disabled={!dirty} className="h-11 rounded-xl px-7 text-sm font-bold">Save Changes</Button>
        </div>
      </form>
    </SectionCard>
  );
}
