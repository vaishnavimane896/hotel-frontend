import { useState } from "react";
import { Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useAccountStore } from "@/context/user/userAccountStore";
import { useUserStore } from "@/context/user/userDashboardStore";
import TabHeading from "./TabHeading";
import { Label } from "@/components/ui/label";

const FIELDS = [
  { k: "current", label: "Current Password", ph: "Enter current password", ac: "current-password" },
  { k: "next", label: "New Password", ph: "At least 8 characters", ac: "new-password" },
  { k: "confirm", label: "Confirm Password", ph: "Re-enter new password", ac: "new-password" },
];
const EMPTY = { current: "", next: "", confirm: "" };

/** Change-password form plus the two-step verification switch. */
export default function SecurityTab() {
  const twoFactor = useAccountStore((s) => s.twoFactor);
  const setTwoFactor = useAccountStore((s) => s.setTwoFactor);
  const [f, setF] = useState(EMPTY);
  const [shown, setShown] = useState({});
  const [tried, setTried] = useState(false);
  const errors = {
    current: !f.current ? "Enter your current password" : "",
    next: f.next.length < 8 ? "Use at least 8 characters" : f.next === f.current ? "Choose a new password" : "",
    confirm: f.confirm !== f.next ? "Passwords don’t match" : "",
  };
  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    setF(EMPTY); setShown({}); setTried(false);
    useUserStore.getState().showToast("Password updated");
  };

  return (
    <div>
      <TabHeading title="Security" subtitle="Keep your account safe with a strong password and two-step verification." />
      <form onSubmit={submit} noValidate className="grid gap-x-6 gap-y-4 md:grid-cols-2">
        {FIELDS.map(({ k, label, ph, ac }, i) => (
          <div key={k} className={i === 0 ? "md:col-span-2" : ""}>
            <Label htmlFor={`cp-${k}`} className="mb-1.5 block text-[14px] font-medium leading-normal text-foreground">{label}</Label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-slate-600" aria-hidden="true" />
              <Input id={`cp-${k}`} type={shown[k] ? "text" : "password"} autoComplete={ac} placeholder={ph} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={tried && !!errors[k]} className="h-12 rounded-xl border-border bg-card pl-11 pr-11 shadow-none" />
              <Button type="button" variant="ghost" size="icon-xs" onClick={() => setShown({ ...shown, [k]: !shown[k] })} aria-label={shown[k] ? `Hide ${label}` : `Show ${label}`} aria-pressed={!!shown[k]} className="absolute inset-y-0 right-2.5 my-auto rounded text-muted-foreground hover:bg-transparent hover:text-slate-800 dark:hover:bg-transparent">
                {shown[k] ? <Eye className="size-[18px]" /> : <EyeOff className="size-[18px]" />}
              </Button>
            </div>
            {tried && errors[k] ? <p role="alert" className="mt-1 text-xs font-medium text-rose-600">{errors[k]}</p> : null}
          </div>
        ))}
        <div className="flex items-end justify-end md:col-span-2"><Button type="submit" className="h-12 rounded-xl px-7 text-[15px] font-bold shadow-md shadow-primary/30">Update Password</Button></div>
      </form>

      <div className="mt-6 flex items-center gap-4 rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sky-100 text-sky-500"><ShieldCheck className="size-5" aria-hidden="true" /></span>
        <div className="min-w-0 flex-1">
          <p id="tf-label" className="text-[15px] font-bold text-foreground">Two-step verification</p>
          <p className="text-[13px] text-muted-foreground">{twoFactor ? "On — we’ll ask for a code when you sign in on a new device." : "Add an extra layer of security to your account."}</p>
        </div>
        <Switch checked={twoFactor} onCheckedChange={setTwoFactor} aria-labelledby="tf-label" />
      </div>
    </div>
  );
}
