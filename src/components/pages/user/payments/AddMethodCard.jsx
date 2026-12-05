import { useState } from "react";
import { Info, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { TabTransition } from "@/components/common/motion";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import { NetworkBadges, detectNetwork } from "./PaymentBrand";
import { BANKS } from "@/data/user/userPaymentsData";
import useCurrentUser from "@/hooks/user/useCurrentUser";
import { useAccountStore } from "@/context/user/userAccountStore";
import { useUserStore } from "@/context/user/userDashboardStore";
import { cn } from "@/lib/utils";

const NETWORK_NAME = { visa: "Visa", mastercard: "Mastercard", rupay: "RuPay" };

const luhn = (digits) => {
  let sum = 0;
  for (let i = 0; i < digits.length; i += 1) {
    let n = Number(digits[digits.length - 1 - i]);
    if (i % 2) { n *= 2; if (n > 9) n -= 9; }
    sum += n;
  }
  return sum % 10 === 0;
};

const fmtCard = (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
const fmtExpiry = (v) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};

function expiryError(v) {
  if (!/^\d{2}\/\d{2}$/.test(v)) return "Enter as MM/YY";
  const [mm, yy] = v.split("/").map(Number);
  if (mm < 1 || mm > 12) return "Month must be 01–12";
  const now = new Date();
  const expiresAfter = new Date(2000 + yy, mm, 1); // first day of the month after expiry
  if (expiresAfter <= now) return "This card has expired";
  return "";
}

function Field({ id, label, error, children, className }) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-slate-700">{label}</Label>
      {children}
      {error ? <p role="alert" className="mt-1 text-xs font-medium text-rose-600">{error}</p> : null}
    </div>
  );
}

const inputCls = "h-11 rounded-xl border-border bg-card text-sm placeholder:text-slate-400";

/** Add a card, UPI ID or net-banking bank. Only the last 4 digits are ever stored — never the CVV. */
export default function AddMethodCard() {
  const addMethod = useAccountStore((s) => s.addMethod);
  const me = useCurrentUser();
  const [tab, setTab] = useState("card");
  const [tried, setTried] = useState(false);
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", name: me.name });
  const [upi, setUpi] = useState("");
  const [bank, setBank] = useState(BANKS[0]);

  const digits = card.number.replace(/\D/g, "");
  const network = detectNetwork(digits);

  const cardErrors = {
    number: digits.length !== 16 ? "Enter a 16-digit card number" : !luhn(digits) ? "This card number looks invalid" : "",
    expiry: expiryError(card.expiry),
    cvv: !/^\d{3,4}$/.test(card.cvv) ? "Enter the 3-digit CVV" : "",
    name: card.name.trim().length < 2 ? "Enter the name on the card" : "",
  };
  const upiError = !/^[a-z0-9.\-_]{2,}@[a-z]{2,}$/i.test(upi.trim()) ? "Enter a valid UPI ID, e.g. name@okaxis" : "";

  const done = (message) => {
    useUserStore.getState().showToast(message);
    setTried(false);
  };

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (tab === "card") {
      if (Object.values(cardErrors).some(Boolean)) return;
      const brand = NETWORK_NAME[network] ?? "Card";
      addMethod({ type: network ?? "card", title: `${brand} ending in ${digits.slice(-4)}`, subtitle: `Expires ${card.expiry}` });
      setCard({ number: "", expiry: "", cvv: "", name: card.name });
      done(`${brand} •• ${digits.slice(-4)} saved`);
    } else if (tab === "upi") {
      if (upiError) return;
      addMethod({ type: "upi", title: "UPI", subtitle: upi.trim().toLowerCase() });
      setUpi("");
      done("UPI ID saved");
    } else {
      addMethod({ type: "netbanking", title: `${bank} Net Banking`, subtitle: "Pay securely through your bank" });
      done(`${bank} added`);
    }
  };

  const show = (err) => (tried ? err : "");

  return (
    <SectionCard id="add-method" title="Add New Payment Method" description="Add a new card, UPI ID or other payment option.">
      <Tabs value={tab} onValueChange={(v) => { setTab(v); setTried(false); }}>
        <TabsList className="grid !h-11 w-full grid-cols-3 rounded-xl bg-primary-100/50 p-1">
          {[["card", "Card"], ["upi", "UPI"], ["netbanking", "Net Banking"]].map(([v, l]) => (
            <TabsTrigger key={v} value={v} className="rounded-lg text-xs font-bold data-active:bg-primary data-active:text-primary-foreground data-active:shadow-sm">{l}</TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <form onSubmit={submit} noValidate className="mt-4">
        <TabTransition k={tab} className="space-y-3.5">
          {tab === "card" ? (
            <>
              <Field id="card-number" label="Card Number" error={show(cardErrors.number)}>
                <div className="relative">
                  <Input id="card-number" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" value={card.number} onChange={(e) => setCard({ ...card, number: fmtCard(e.target.value) })} aria-invalid={!!show(cardErrors.number)} className={cn(inputCls, "pr-32")} />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2"><NetworkBadges active={network} /></span>
                </div>
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field id="card-expiry" label="Expiry Date" error={show(cardErrors.expiry)}>
                  <Input id="card-expiry" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: fmtExpiry(e.target.value) })} aria-invalid={!!show(cardErrors.expiry)} className={inputCls} />
                </Field>
                <Field id="card-cvv" label="CVV" error={show(cardErrors.cvv)}>
                  <div className="relative">
                    <Input id="card-cvv" type="password" inputMode="numeric" autoComplete="cc-csc" placeholder="123" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })} aria-invalid={!!show(cardErrors.cvv)} className={cn(inputCls, "pr-9")} />
                    <Tooltip>
                      <TooltipTrigger render={<button type="button" aria-label="What is CVV?" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600" />}><Info className="size-4" /></TooltipTrigger>
                      <TooltipContent>The 3-digit code on the back of your card. We never save it.</TooltipContent>
                    </Tooltip>
                  </div>
                </Field>
              </div>
              <Field id="card-name" label="Cardholder Name" error={show(cardErrors.name)}>
                <Input id="card-name" autoComplete="cc-name" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} aria-invalid={!!show(cardErrors.name)} className={inputCls} />
              </Field>
            </>
          ) : tab === "upi" ? (
            <Field id="upi-id" label="UPI ID" error={show(upiError)}>
              <Input id="upi-id" placeholder="name@okaxis" autoComplete="off" value={upi} onChange={(e) => setUpi(e.target.value)} aria-invalid={!!show(upiError)} className={inputCls} />
            </Field>
          ) : (
            <Field id="bank" label="Choose your bank">
              <div className="flex items-center gap-2">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-50 text-sky-600"><Landmark className="size-5" /></span>
                <SelectField id="bank" value={bank} onChange={(e) => setBank(e.target.value)} className="h-11 rounded-xl border-border bg-card">
                  {BANKS.map((b) => <SelectFieldOption key={b} value={b}>{b}</SelectFieldOption>)}
                </SelectField>
              </div>
            </Field>
          )}
        </TabTransition>

        <Button type="submit" className="mt-4 h-11 w-full rounded-xl text-sm font-bold">{tab === "card" ? "Save Card" : tab === "upi" ? "Save UPI ID" : "Add Bank"}</Button>
      </form>
    </SectionCard>
  );
}
