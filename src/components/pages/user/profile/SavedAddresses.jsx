import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Building2, House, MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import UserModal, { UserConfirm } from "@/components/pages/user/shared/UserModal";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import { useAccountStore } from "@/context/user/userAccountStore";
import { useUserStore } from "@/context/user/userDashboardStore";
import { ADDRESS_LABELS } from "@/data/user/userProfileData";
import { cn } from "@/lib/utils";

const ICONS = { Home: House, Office: Building2, Other: MapPin };
const toast = (m) => useUserStore.getState().showToast(m);
const BLANK = { label: "Home", line: "", city: "Pune, Maharashtra", pincode: "", isDefault: false };

function AddressDialog({ open, address, onClose }) {
  const save = useAccountStore((s) => s.saveAddress);
  const [f, setF] = useState(address ?? BLANK);
  const [tried, setTried] = useState(false);
  const errors = {
    line: f.line.trim().length < 3 ? "Enter the street or area" : "",
    city: f.city.trim().length < 2 ? "Enter the city" : "",
    pincode: !/^\d{6}$/.test(f.pincode) ? "Enter a 6-digit pincode" : "",
  };
  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (Object.values(errors).some(Boolean)) return;
    save({ ...f, id: f.id ?? `ad-${Date.now()}`, line: f.line.trim(), city: f.city.trim() });
    toast(address ? "Address updated" : "Address added");
    onClose();
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  return (
    <UserModal
      open={open}
      onOpenChange={(o) => { if (!o) onClose(); }}
      icon={MapPin}
      title={address ? "Edit address" : "Add new address"}
      description="We'll use this to deliver your orders."
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose} className="h-11 rounded-xl px-5 font-semibold">Cancel</Button>
          <Button type="submit" form="address-form" className="h-11 rounded-xl px-6 font-bold">{address ? "Save address" : "Add address"}</Button>
        </>
      }
    >
      <form id="address-form" onSubmit={submit} noValidate className="space-y-3.5">
          <div role="radiogroup" aria-label="Address type" className="grid grid-cols-3 gap-2">
            {ADDRESS_LABELS.map((l) => {
              const Icon = ICONS[l];
              const on = f.label === l;
              return (
                <Button variant="unstyled" key={l} type="button" role="radio" aria-checked={on} onClick={() => setF({ ...f, label: l })} className={cn("flex h-10 items-center justify-center gap-1.5 rounded-xl border text-[13px] font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring", on ? "border-primary bg-primary-50 text-primary" : "border-border text-slate-600 hover:bg-primary-50/50")}>
                  <Icon className="size-4" />{l}
                </Button>
              );
            })}
          </div>
          {[["line", "Street / area", "street-address"], ["city", "City & state", "address-level2"], ["pincode", "Pincode", "postal-code"]].map(([k, label, ac]) => (
            <div key={k}>
              <Label htmlFor={`ad-${k}`} className="mb-1.5 block text-[13px] font-medium">{label}</Label>
              <Input id={`ad-${k}`} autoComplete={ac} inputMode={k === "pincode" ? "numeric" : undefined} value={f[k]} onChange={k === "pincode" ? (e) => setF({ ...f, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) }) : set(k)} aria-invalid={tried && !!errors[k]} className="h-11 rounded-xl" />
              {tried && errors[k] ? <p role="alert" className="mt-1 text-xs font-medium text-rose-600">{errors[k]}</p> : null}
            </div>
          ))}
          <Label className="justify-between gap-3 rounded-xl bg-slate-50 px-3.5 py-3 text-[13px] leading-normal font-medium text-slate-700">
            Make this my default address
            <Switch checked={f.isDefault} onCheckedChange={(v) => setF({ ...f, isDefault: v })} />
          </Label>
      </form>
    </UserModal>
  );
}

/** Delivery addresses. The default one is highlighted; deleting it promotes the next one. */
export default function SavedAddresses() {
  const addresses = useAccountStore((s) => s.addresses);
  const remove = useAccountStore((s) => s.removeAddress);
  const [dialog, setDialog] = useState(null); // null | { address? }
  const [toRemove, setToRemove] = useState(null);

  return (
    <SectionCard
      title="Saved Addresses"
      action={<Button variant="ghost" onClick={() => setDialog({})} className="h-9 rounded-lg bg-primary-50 px-3 text-[13px] font-bold text-primary hover:bg-primary-100"><Plus className="size-4" />Add New Address</Button>}
      className="h-full"
    >
      <ul className="space-y-3">
        <AnimatePresence initial={false}>
          {addresses.map((a) => {
            const Icon = ICONS[a.label] ?? MapPin;
            return (
              <motion.li key={a.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.22 }}>
                <div className={cn("flex items-center gap-3.5 rounded-xl border p-3.5", a.isDefault ? "border-primary-300 border-l-4 border-l-primary bg-primary-50/70" : "border-slate-200/80 bg-card")}>
                  <span className={cn("grid size-12 shrink-0 place-items-center rounded-full", a.isDefault ? "bg-primary-100 text-primary" : "bg-slate-100 text-slate-600")}><Icon className="size-6" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-bold text-foreground">{a.label}</p>
                    <p className="text-[13px] text-slate-600">{a.line}, {a.city}</p>
                    <p className="text-[13px] text-slate-600">{a.pincode}</p>
                  </div>
                  {a.isDefault ? <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-bold text-primary">Default</span> : null}
                  <Button variant="ghost" size="icon" aria-label={`Edit ${a.label} address`} onClick={() => setDialog({ address: a })} className="text-slate-600"><Pencil className="size-4" /></Button>
                  <Button variant="ghost" size="icon" aria-label={`Delete ${a.label} address`} onClick={() => setToRemove(a)} className="text-rose-500 hover:bg-rose-50 hover:text-rose-600"><Trash2 className="size-4" /></Button>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
        {!addresses.length ? (
          <li className="rounded-xl border border-dashed border-primary-200 bg-primary-50/40 p-6 text-center">
            <MapPin className="mx-auto size-6 text-primary" />
            <p className="mt-2 text-sm font-bold text-foreground">No saved addresses</p>
            <p className="text-xs text-muted-foreground">Add one so checkout takes a single tap.</p>
          </li>
        ) : null}
      </ul>

      {dialog ? <AddressDialog key={dialog.address?.id ?? "new"} open address={dialog.address} onClose={() => setDialog(null)} /> : null}
      <UserConfirm
        open={!!toRemove}
        onOpenChange={(o) => { if (!o) setToRemove(null); }}
        title="Delete this address?"
        description={toRemove ? `${toRemove.label} (${toRemove.line}) will be removed from your account.` : ""}
        confirmText="Delete"
        onConfirm={() => { remove(toRemove.id); toast(`${toRemove.label} address deleted`); setToRemove(null); }}
      />
    </SectionCard>
  );
}
