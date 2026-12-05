import { useState } from "react";
import { CalendarDays, Mail, MapPin, Phone, User, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";
import { useAccountStore } from "@/context/user/userAccountStore";
import { useUserStore } from "@/context/user/userDashboardStore";
import { LOCATIONS } from "@/data/user/userSettingsData";
import { cn } from "@/lib/utils";
import TabHeading from "./TabHeading";
import { Label } from "@/components/ui/label";

const GENDER = { male: "Male", female: "Female", other: "Other" };
const FIELDS = ["fullName", "phone", "dob", "gender", "location"];
const field = "h-12 rounded-xl border-border bg-card pl-11 text-[14.5px] shadow-none";

function Field({ id, label, icon: Icon, required, error, hint, children }) {
  return (
    <div>
      <Label htmlFor={id} className="mb-1.5 block text-[14px] font-medium leading-normal text-foreground">{label}{required ? <span className="text-primary"> *</span> : null}</Label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-[18px] -translate-y-1/2 text-slate-600" aria-hidden="true" />
        {children}
      </div>
      {error || hint ? <p role={error ? "alert" : undefined} className={cn("mt-1 text-xs", error ? "font-medium text-rose-600" : "text-muted-foreground")}>{error || hint}</p> : null}
    </div>
  );
}

/** Always-editable form. Save stays disabled until something changes; Cancel puts the saved values back. */
export default function PersonalInfoTab() {
  const profile = useAccountStore((s) => s.profile);
  const saveProfile = useAccountStore((s) => s.saveProfile);
  const [draft, setDraft] = useState(profile);
  const [tried, setTried] = useState(false);

  const dirty = FIELDS.some((k) => draft[k] !== profile[k]);
  const errors = {
    fullName: draft.fullName.trim().length < 2 ? "Enter your full name" : "",
    phone: draft.phone.replace(/\D/g, "").length < 10 ? "Enter a valid phone number" : "",
    dob: !draft.dob ? "Pick your date of birth" : new Date(draft.dob) > new Date() ? "Date of birth can’t be in the future" : "",
  };
  const set = (k) => (e) => setDraft((d) => ({ ...d, [k]: e.target.value }));
  const err = (k) => (tried ? errors[k] : "");

  const cancel = () => { setDraft(profile); setTried(false); };
  const save = (e) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    saveProfile({ fullName: draft.fullName.trim(), phone: draft.phone, dob: draft.dob, gender: draft.gender, location: draft.location, phoneVerified: draft.phone !== profile.phone ? false : profile.phoneVerified });
    setTried(false);
    useUserStore.getState().showToast("Profile updated");
  };

  return (
    <form onSubmit={save} noValidate>
      <TabHeading title="Personal Information" subtitle="Update your basic details and contact information." />
      <div className="grid gap-x-6 gap-y-4 md:grid-cols-2">
        <Field id="p-name" label="Full Name" icon={User} required error={err("fullName")}>
          <Input id="p-name" value={draft.fullName} onChange={set("fullName")} autoComplete="name" aria-invalid={!!err("fullName")} className={field} />
        </Field>
        <Field id="p-gender" label="Gender" icon={Users}>
          <SelectField id="p-gender" value={draft.gender} onChange={set("gender")} className={cn(field, "h-12 pr-10")}>
            {Object.entries(GENDER).map(([v, l]) => <SelectFieldOption key={v} value={v}>{l}</SelectFieldOption>)}
          </SelectField>
        </Field>
        <Field id="p-email" label="Email Address" icon={Mail} required hint="Email can’t be changed here.">
          <Input id="p-email" value={profile.email} readOnly disabled className={cn(field, "bg-slate-100 text-slate-600 disabled:opacity-100")} />
        </Field>
        <Field id="p-phone" label="Phone Number" icon={Phone} error={err("phone")}>
          <Input id="p-phone" type="tel" value={draft.phone} onChange={set("phone")} autoComplete="tel" aria-invalid={!!err("phone")} className={field} />
        </Field>
        <Field id="p-dob" label="Date of Birth" icon={CalendarDays} error={err("dob")}>
          <Input id="p-dob" type="date" max={new Date().toISOString().slice(0, 10)} value={draft.dob} onChange={set("dob")} aria-invalid={!!err("dob")} className={field} />
        </Field>
        <Field id="p-location" label="Location" icon={MapPin}>
          <SelectField id="p-location" value={draft.location} onChange={set("location")} className={cn(field, "h-12 pr-10")}>
            {LOCATIONS.map((l) => <SelectFieldOption key={l} value={l}>{l}</SelectFieldOption>)}
          </SelectField>
        </Field>
      </div>

      <div className="mt-7 flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={cancel} disabled={!dirty} className="h-12 rounded-xl border-border px-7 text-[15px] font-semibold shadow-sm">Cancel</Button>
        <Button type="submit" disabled={!dirty} className="h-12 rounded-xl px-7 text-[15px] font-bold shadow-md shadow-primary/30">Save Changes</Button>
      </div>
    </form>
  );
}
