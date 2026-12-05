import { useState } from "react";
import { Monitor, ChefHat, Printer, ScanLine, Plus, MoreHorizontal } from "lucide-react";
import { Card, Status, Orange, Outline, Table, useToast } from "../settingsUi";
import { Button } from "@/components/ui/button";
import { TableRow, TableCell } from "@/components/ui/table";

const ICON = { "POS Terminal": Monitor, "Kitchen Display": ChefHat, "Receipt Printer": Printer, "Barcode Scanner": ScanLine };
const START = [
  { id: "POS-01", type: "POS Terminal", loc: "Main Counter", on: true, seen: "Oct 10, 2026 9:40 AM" },
  { id: "KDS-01", type: "Kitchen Display", loc: "Kitchen", on: true, seen: "Oct 10, 2026 9:35 AM" },
  { id: "RP-01", type: "Receipt Printer", loc: "Front Desk", on: true, seen: "Oct 10, 2026 9:38 AM" },
  { id: "SC-01", type: "Barcode Scanner", loc: "Inventory", on: false, seen: "Oct 09, 2026 8:12 PM" },
];

export default function DeviceManagementTab() {
  const [devs, setDevs] = useState(START);
  const [sel, setSel] = useState(null);
  const [menu, setMenu] = useState(null);
  const { show, Toast } = useToast();
  const patch = (id, p) => setDevs((d) => d.map((x) => (x.id === id ? { ...x, ...p } : x)));
  const cur = devs.find((d) => d.id === sel);
  const add = () => { setDevs((d) => [...d, { id: `DEV-0${d.length + 1}`, type: "POS Terminal", loc: "Unassigned", on: true, seen: "Just now" }]); show("Device added"); };
  return (
    <div className="space-y-4">
      <Toast />
      <div className="flex justify-end"><Orange onClick={add}><Plus className="h-3.5 w-3.5" /> Add Device</Orange></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {devs.map((d) => { const I = ICON[d.type]; return (
          <div key={d.id} className={`rounded-2xl border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${sel === d.id ? "border-primary ring-2 ring-primary-100" : "border-slate-200/80"}`}>
            <div className="flex items-start gap-3">
              <I className="h-5 w-5 text-foreground" />
              <div className="flex-1"><p className="text-sm font-bold text-foreground">{d.type}</p><Status ok={d.on}>{d.on ? "Online" : "Offline"}</Status><p className="mt-1 text-[11px] text-muted-foreground">{d.id}<br />{d.loc}</p></div>
            </div>
            <Button variant="ghost" type="button" onClick={() => setSel(sel === d.id ? null : d.id)} className="h-auto border-0 mt-3 text-xs font-bold text-primary hover:underline">View Details</Button>
          </div>); })}
      </div>
      {cur && (
        <Card title={`${cur.type} · ${cur.id}`} desc={`${cur.loc} — last active ${cur.seen}`} right={<Status ok={cur.on}>{cur.on ? "Online" : "Offline"}</Status>}>
          <div className="flex flex-wrap gap-2">
            <Outline onClick={() => { patch(cur.id, { on: !cur.on }); show(`${cur.id} is ${cur.on ? "offline" : "online"}`); }}>{cur.on ? "Set offline" : "Set online"}</Outline>
            <Outline onClick={() => show(`Restart sent to ${cur.id}`)}>Restart</Outline>
          </div>
        </Card>
      )}
      <Card title="All Devices">
        <Table head={["Device Name", "Type", "Location", "Status", "Last Active", "Actions"]}>
          {devs.map((d) => (
            <TableRow key={d.id}>
              <TableCell className="whitespace-normal font-semibold">{d.id}</TableCell><TableCell className="whitespace-normal">{d.type}</TableCell><TableCell className="whitespace-normal">{d.loc}</TableCell>
              <TableCell className="whitespace-normal"><Status ok={d.on}>{d.on ? "Online" : "Offline"}</Status></TableCell><TableCell className="whitespace-normal text-muted-foreground">{d.seen}</TableCell>
              <TableCell className="whitespace-normal relative">
                <Button variant="ghost" type="button" aria-label="Actions" onClick={() => setMenu(menu === d.id ? null : d.id)} className="h-auto border-0 rounded p-1 hover:bg-slate-100"><MoreHorizontal className="h-4 w-4" /></Button>
                {menu === d.id && (
                  <div className="absolute right-4 top-9 z-10 w-36 rounded-xl border border-border bg-card p-1 text-xs shadow-lg">
                    <Button variant="ghost" type="button" className="h-auto border-0 w-full rounded-lg px-3 py-2 text-left hover:bg-primary-50" onClick={() => { setSel(d.id); setMenu(null); }}>View details</Button>
                    <Button variant="ghost" type="button" className="h-auto border-0 w-full rounded-lg px-3 py-2 text-left hover:bg-primary-50" onClick={() => { patch(d.id, { on: !d.on }); setMenu(null); show("Status updated"); }}>Toggle status</Button>
                    <Button variant="ghost" type="button" className="h-auto border-0 w-full rounded-lg px-3 py-2 text-left text-red-500 hover:bg-red-50" onClick={() => { setDevs((x) => x.filter((y) => y.id !== d.id)); setMenu(null); show("Device removed"); }}>Remove</Button>
                  </div>)}
              </TableCell>
            </TableRow>))}
        </Table>
      </Card>
    </div>
  );
}
