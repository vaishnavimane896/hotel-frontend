import { useState } from "react";
import { Server, Database, Wifi, CreditCard, RefreshCw } from "lucide-react";
import { Card, Outline, Table, useToast } from "../settingsUi";
import { Button } from "@/components/ui/button";
import { TableRow, TableCell } from "@/components/ui/table";

const TOP = [[Server, "Server Status", "Online", "All services running"], [Database, "Database", "Connected", "MongoDB Atlas"], [Wifi, "Internet", "Active", "Good Connection"], [CreditCard, "Payment Gateway", "Operational", "All systems working"]];
const SVC = ["Web Application", "Database Service", "Payment Service", "Notification Service", "Backup Service"];
const roll = () => SVC.map(() => ({ ms: Math.round(60 + Math.random() * 260), up: (99.6 + Math.random() * 0.4).toFixed(1) }));

export default function SystemStatusTab() {
  const [rows, setRows] = useState(roll);
  const [spin, setSpin] = useState(false);
  const { show, Toast } = useToast();
  const refresh = () => { setSpin(true); setTimeout(() => { setRows(roll()); setSpin(false); show("Status refreshed"); }, 600); };
  return (
    <div className="space-y-4">
      <Toast />
      <div className="flex items-center justify-end gap-3 text-[11px] text-muted-foreground">Last Updated: Oct 10, 2026
        <Outline onClick={refresh}><RefreshCw className={`h-3 w-3 ${spin ? "animate-spin" : ""}`} /> Refresh</Outline></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TOP.map(([I, t, s, d]) => (
          <Button variant="ghost" key={t} type="button" onClick={() => show(`${t}: ${s}`)} className="h-auto justify-start flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-card p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600"><I className="h-4 w-4" /></span>
            <span><span className="block text-sm font-bold text-foreground">{t}</span><span className="text-[11px] font-semibold text-emerald-600">● {s}</span><span className="block text-[11px] text-muted-foreground">{d}</span></span>
          </Button>))}
      </div>
      <Card title="Service Health">
        <Table head={["Service", "Status", "Response Time", "Uptime"]}>
          {SVC.map((s, i) => (<TableRow key={s}><TableCell className="whitespace-normal"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-500" />{s}</TableCell><TableCell className="whitespace-normal font-semibold text-emerald-600">Healthy</TableCell><TableCell className="whitespace-normal">{rows[i].ms} ms</TableCell><TableCell className="whitespace-normal">{rows[i].up}%</TableCell></TableRow>))}
        </Table>
      </Card>
    </div>
  );
}
