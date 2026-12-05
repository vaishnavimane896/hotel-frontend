import { Printer } from "lucide-react";
import { Card, SelectField, ToggleTile, Orange, Outline, useSet, useToast } from "../settingsUi";

export default function ReceptionPrintingTab() {
  const [f, set] = useSet({ kot: "kitchen_main", rec: "front_desk", paper: "80mm", autoKot: true, autoBill: false });
  const { show, Toast } = useToast();
  return (
    <div className="space-y-4">
      <Toast />
      <Card icon={Printer} title="Thermal Printing Setup" desc="Configure default thermal printers for Kitchen Order Tickets (KOT) and billing receipts."
        right={<Outline onClick={() => show("Test page sent to printer")}>Print test page</Outline>}>
        <div className="grid gap-5 sm:grid-cols-3">
          <SelectField label="Kitchen Printer (KOT)" value={f.kot} onChange={set("kot")} options={["kitchen_main", "kitchen_bar"]} />
          <SelectField label="Billing / Receipt Printer" value={f.rec} onChange={set("rec")} options={["front_desk", "cashier_2"]} />
          <SelectField label="Paper Size" value={f.paper} onChange={set("paper")} options={["58mm", "80mm"]} />
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <ToggleTile label="Auto-Print KOT on Order" hint="Automatically print tickets to kitchen upon order confirmation." checked={f.autoKot} onChange={set("autoKot")} />
          <ToggleTile label="Auto-Print Final Invoice" hint="Automatically trigger receipt printing after checkout." checked={f.autoBill} onChange={set("autoBill")} />
        </div>
        <div className="mt-5 flex justify-end"><Orange onClick={() => show("Printing settings saved")}>Save changes</Orange></div>
      </Card>
    </div>
  );
}
