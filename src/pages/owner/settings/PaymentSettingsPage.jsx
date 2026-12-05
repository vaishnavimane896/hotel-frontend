import { CreditCard, Banknote, QrCode, Globe, Wallet, Receipt, RotateCcw, SlidersHorizontal } from "lucide-react";
import { ModulePage, Card, ToggleLine, SelectField, ToggleCard, useSet } from "@/components/pages/owner/settings/settingsUi";

const TABS = [{ id: "g", label: "General", icon: CreditCard }, { id: "m", label: "Payment Methods", icon: Wallet }, { id: "r", label: "Receipts", icon: Receipt }, { id: "f", label: "Refunds", icon: RotateCcw }];

function General() {
  const [f, set] = useSet({ cash: true, card: true, upi: true, online: true, wallet: false, def: "Cash", print: true, sum: true, tips: false, round: true });
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card icon={CreditCard} title="Accepted Payment Methods"><div className="divide-y divide-slate-100">
        <ToggleLine icon={Banknote} label="Cash" checked={f.cash} onChange={set("cash")} />
        <ToggleLine icon={CreditCard} label="Card Payment" checked={f.card} onChange={set("card")} />
        <ToggleLine icon={QrCode} label="UPI Payment" checked={f.upi} onChange={set("upi")} />
        <ToggleLine icon={Globe} label="Online Payment" checked={f.online} onChange={set("online")} />
        <ToggleLine icon={Wallet} label="Wallet Payment" checked={f.wallet} onChange={set("wallet")} />
      </div></Card>
      <Card icon={SlidersHorizontal} title="Payment Preferences">
        <SelectField label="Default Payment Method" value={f.def} onChange={set("def")} options={["Cash", "Card", "UPI"]} />
        <div className="mt-2 divide-y divide-slate-100">
          <ToggleLine label="Auto Print Receipt" checked={f.print} onChange={set("print")} />
          <ToggleLine label="Show Payment Summary" checked={f.sum} onChange={set("sum")} />
          <ToggleLine label="Enable Tips" checked={f.tips} onChange={set("tips")} />
          <ToggleLine label="Round Off Amount" checked={f.round} onChange={set("round")} />
        </div>
      </Card>
    </div>
  );
}
export default function PaymentSettingsPage() {
  return <ModulePage icon={CreditCard} art={Wallet} title="Payment Settings" subtitle="Configure accepted payment methods and payment preferences." tabs={TABS}
    render={(t) => t === "g" ? <General /> :
      <ToggleCard icon={CreditCard} title={TABS.find((x) => x.id === t).label} desc="Options for this section." items={[["a", "Enable", "", 1], ["b", "Email copy to customer", "", 0], ["c", "Require manager approval", "", 1]]} />} />;
}
