import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import UserModal from "@/components/pages/user/shared/UserModal";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import { useUserStore } from "@/context/user/userDashboardStore";

/** Destructive action sits last and needs a typed confirmation. */
export default function DeleteAccountCard() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const ok = text.trim() === "DELETE";
  const close = (o) => { setOpen(o); if (!o) setText(""); };

  return (
    <SectionCard id="settings-delete" icon={Trash2} title="Delete Account" description="Permanently remove your account, saved cards, orders and reward points." className="border-rose-200/80 [&_header>span]:bg-rose-100 [&_header>span]:text-rose-600">
      <Button variant="outline" onClick={() => setOpen(true)} className="h-10 rounded-xl border-rose-200 px-4 text-[13px] font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-600">Delete my account</Button>
      <UserModal
        open={open}
        onOpenChange={close}
        size="sm"
        icon={Trash2}
        tone="rose"
        title="Delete your account?"
        description="This removes your orders, saved payment methods and reward points. We'll email you a link to confirm before anything is deleted."
        footer={
          <>
            <Button variant="outline" onClick={() => close(false)} className="h-11 rounded-xl px-5 font-semibold">Keep my account</Button>
            <Button disabled={!ok} onClick={() => { close(false); useUserStore.getState().showToast("Check your email to confirm deletion"); }} className="h-11 rounded-xl bg-rose-600 px-5 font-bold text-white hover:bg-rose-700">Send confirmation email</Button>
          </>
        }
      >
        <Label htmlFor="delete-confirm" className="mb-1.5 block text-[13px] font-medium">Type <span className="font-extrabold">DELETE</span> to continue</Label>
        <Input id="delete-confirm" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" className="h-11 rounded-xl" />
      </UserModal>
    </SectionCard>
  );
}
