import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Banknote, CreditCard, MoreVertical, Plus, Star, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { UserConfirm } from "@/components/pages/user/shared/UserModal";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import { BrandMark } from "./PaymentBrand";
import { useAccountStore } from "@/context/user/userAccountStore";
import { useUserStore } from "@/context/user/userDashboardStore";

const toast = (m) => useUserStore.getState().showToast(m);

/** Saved cards / UPI with default badge, per-row menu, and the Cash on Delivery switch. */
export default function SavedMethods({ onAdd }) {
  const methods = useAccountStore((s) => s.methods);
  const codEnabled = useAccountStore((s) => s.codEnabled);
  const setDefault = useAccountStore((s) => s.setDefaultMethod);
  const remove = useAccountStore((s) => s.removeMethod);
  const setCod = useAccountStore((s) => s.setCod);
  const [toRemove, setToRemove] = useState(null);

  return (
    <SectionCard
      title="Saved Payment Methods"
      description="Manage your cards, UPI and other payment options."
      action={<Button onClick={onAdd} className="h-9 rounded-lg px-3.5 text-[13px] font-bold"><Plus className="size-4" />Add Payment Method</Button>}
    >
      <ul className="space-y-2.5">
        <AnimatePresence initial={false}>
          {methods.map((m) => (
            <motion.li
              key={m.id}
              layout
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-card p-3">
                <BrandMark type={m.type} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[15px] font-bold text-foreground">{m.title}</p>
                  <p className="truncate text-[13px] text-muted-foreground">{m.subtitle}</p>
                </div>
                {m.isDefault ? <Badge className="rounded-full bg-emerald-100 px-3 text-xs font-bold text-emerald-700 hover:bg-emerald-100">Default</Badge> : null}
                <DropdownMenu>
                  <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label={`Options for ${m.title}`} className="rounded-full text-muted-foreground" />}>
                    <MoreVertical className="size-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 rounded-xl p-1.5">
                    {!m.isDefault ? (
                      <DropdownMenuItem onClick={() => { setDefault(m.id); toast(`${m.title} is now your default`); }} className="rounded-lg"><Star className="size-4" />Set as default</DropdownMenuItem>
                    ) : null}
                    {!m.isDefault ? <DropdownMenuSeparator /> : null}
                    <DropdownMenuItem variant="destructive" onClick={() => setToRemove(m)} className="rounded-lg"><Trash2 className="size-4" />Remove</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>

        {!methods.length ? (
          <li className="rounded-xl border border-dashed border-primary-200 bg-primary-50/40 p-6 text-center">
            <CreditCard className="mx-auto size-6 text-primary" />
            <p className="mt-2 text-sm font-bold text-foreground">No saved methods yet</p>
            <p className="text-xs text-muted-foreground">Add a card or UPI ID to check out faster.</p>
          </li>
        ) : null}

        <li>
          <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-card p-3">
            <span className="grid h-11 w-16 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-600"><Banknote className="size-6" /></span>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-bold text-foreground">Cash on Delivery</p>
              <p className="text-[13px] text-muted-foreground">Pay with cash when your order arrives</p>
            </div>
            <Switch
              checked={codEnabled}
              onCheckedChange={(v) => { setCod(v); toast(v ? "Cash on Delivery turned on" : "Cash on Delivery turned off"); }}
              aria-label="Cash on Delivery"
            />
          </div>
        </li>
      </ul>

      <UserConfirm
        open={!!toRemove}
        onOpenChange={(o) => { if (!o) setToRemove(null); }}
        title="Remove payment method?"
        description={toRemove ? `${toRemove.title} will be removed from your account.` : ""}
        confirmText="Remove"
        onConfirm={() => { remove(toRemove.id); toast(`${toRemove.title} removed`); setToRemove(null); }}
      />
    </SectionCard>
  );
}
