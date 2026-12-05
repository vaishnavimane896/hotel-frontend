import { useState } from "react";
import { KeyRound, Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import UserModal from "@/components/pages/user/shared/UserModal";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import { useAccountStore } from "@/context/user/userAccountStore";
import { useUserStore } from "@/context/user/userDashboardStore";

const toast = (m) => useUserStore.getState().showToast(m);
const EMPTY = { current: "", next: "", confirm: "" };

function ChangePasswordDialog({ open, onOpenChange }) {
  const [f, setF] = useState(EMPTY);
  const [tried, setTried] = useState(false);
  const errors = {
    current: !f.current ? "Enter your current password" : "",
    next: f.next.length < 8 ? "Use at least 8 characters" : f.next === f.current ? "Choose a password you haven't used here" : "",
    confirm: f.confirm !== f.next ? "Passwords don't match" : "",
  };
  const close = (o) => { if (!o) { setF(EMPTY); setTried(false); } onOpenChange(o); };
  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    close(false);
    toast("Password updated");
  };
  const fields = [["current", "Current password", "current-password"], ["next", "New password", "new-password"], ["confirm", "Confirm new password", "new-password"]];

  return (
    <UserModal
      open={open}
      onOpenChange={close}
      size="sm"
      icon={KeyRound}
      title="Change password"
      description="You'll stay signed in on this device."
      footer={
        <>
          <Button type="button" variant="outline" onClick={() => close(false)} className="h-11 rounded-xl px-5 font-semibold">Cancel</Button>
          <Button type="submit" form="password-form" className="h-11 rounded-xl px-6 font-bold">Update password</Button>
        </>
      }
    >
      <form id="password-form" onSubmit={submit} noValidate className="space-y-3">
          {fields.map(([k, label, ac]) => (
            <div key={k}>
              <Label htmlFor={`pw-${k}`} className="mb-1.5 block text-[13px] font-medium">{label}</Label>
              <Input id={`pw-${k}`} type="password" autoComplete={ac} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={tried && !!errors[k]} className="h-11 rounded-xl" />
              {tried && errors[k] ? <p role="alert" className="mt-1 text-xs font-medium text-rose-600">{errors[k]}</p> : null}
            </div>
          ))}
      </form>
    </UserModal>
  );
}

export default function SecurityCard() {
  const twoFactor = useAccountStore((s) => s.twoFactor);
  const setTwoFactor = useAccountStore((s) => s.setTwoFactor);
  const [open, setOpen] = useState(false);

  return (
    <SectionCard id="settings-security" icon={Lock} title="Security" description="Keep your account and payments safe.">
      <ul className="divide-y divide-slate-100">
        <li className="flex items-center gap-3 pb-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-50 text-primary"><KeyRound className="size-[18px]" /></span>
          <div className="min-w-0 flex-1"><p className="text-[13px] font-semibold text-foreground">Password</p><p className="text-xs text-muted-foreground">Use a strong password you don't use anywhere else.</p></div>
          <Button variant="outline" onClick={() => setOpen(true)} className="h-9 rounded-lg border-border text-[13px] font-semibold">Change</Button>
        </li>
        <li className="flex items-center gap-3 pt-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-50 text-primary"><ShieldCheck className="size-[18px]" /></span>
          <div className="min-w-0 flex-1"><p id="tfa-label" className="text-[13px] font-semibold text-foreground">Two-step verification</p><p className="text-xs text-muted-foreground">Ask for a code from your phone when you sign in.</p></div>
          <Switch checked={twoFactor} onCheckedChange={(v) => { setTwoFactor(v); toast(v ? "Two-step verification on" : "Two-step verification off"); }} aria-labelledby="tfa-label" />
        </li>
      </ul>
      <ChangePasswordDialog open={open} onOpenChange={setOpen} />
    </SectionCard>
  );
}
