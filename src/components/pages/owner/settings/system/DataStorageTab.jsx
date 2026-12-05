import { useState } from "react";
import { Database } from "lucide-react";
import { Card, Status, Orange, ToggleLine, SelectField, Table, useSet, useToast } from "../settingsUi";
import { TableRow, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

const USE = [["Menu Images", 2.4, "#3B82F6"], ["Order Data", 1.8, "#2d5bff"], ["Customer Data", 1.2, "#10B981"], ["Other Files", 1.0, "#94a3b8"]];

export default function DataStorageTab() {
  const [hist, setHist] = useState([["Oct 09, 2026 11:30 PM", "Full Backup", "1.2 GB"], ["Oct 08, 2026 11:30 PM", "Full Backup", "1.2 GB"], ["Oct 07, 2026 11:30 PM", "Incremental", "310 MB"]]);
  const [f, set] = useSet({ auto: true, freq: "Daily", time: "02:00 AM" });
  const [pct, setPct] = useState(null);
  const { show, Toast } = useToast();
  const R = 46, C = 2 * Math.PI * R;
  const backup = () => {
    setPct(0);
    const iv = setInterval(() => setPct((p) => {
      if (p >= 100) { clearInterval(iv); setHist((h) => [["Oct 10, 2026 " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), "Full Backup", "1.2 GB"], ...h]); show("Backup created"); setTimeout(() => setPct(null), 300); return 100; }
      return p + 10;
    }), 140);
  };
  return (
    <div className="space-y-4">
      <Toast />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card icon={Database} title="Database Backup" desc="Create and manage backups of your restaurant data.">
          <div className="mb-3 flex items-center gap-2 text-[11px] text-muted-foreground">Last Backup: {hist[0][0]} <Status>Success</Status></div>
          {pct !== null && <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-primary-100"><div className="h-full bg-primary transition-all" style={{ width: `${pct}%` }} /></div>}
          <Orange className="w-full py-2.5" disabled={pct !== null} onClick={backup}>{pct !== null ? `Backing up… ${pct}%` : "Create New Backup"}</Orange>
          <ToggleLine label="Auto Backup" checked={f.auto} onChange={set("auto")} />
          <div className="grid grid-cols-2 gap-3"><SelectField label="" value={f.freq} onChange={set("freq")} options={["Daily", "Weekly"]} /><SelectField label="" value={f.time} onChange={set("time")} options={["02:00 AM", "04:00 AM", "11:30 PM"]} /></div>
        </Card>
        <Card title="Storage Usage">
          <div className="flex flex-wrap items-center gap-8">
            <svg viewBox="0 0 120 120" className="h-36 w-36 -rotate-90">
              <circle cx="60" cy="60" r={R} fill="none" stroke="#f1f5f9" strokeWidth="12" />
              {USE.map(([n, v, c], i) => { const len = (v / 10) * C; const start = USE.slice(0, i).reduce((sum, [, x]) => sum + (x / 10) * C, 0); return <circle key={n} cx="60" cy="60" r={R} fill="none" stroke={c} strokeWidth="12" strokeDasharray={`${len} ${C}`} strokeDashoffset={-start} />; })}
              <g transform="rotate(90 60 60)" textAnchor="middle"><text x="60" y="58" className="fill-slate-900 text-[17px] font-extrabold">64%</text><text x="60" y="72" className="fill-slate-500 text-[8px]">Used</text></g>
            </svg>
            <ul className="space-y-2 text-xs">{USE.map(([n, v, c]) => <li key={n} className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: c }} />{n}<b className="ml-auto pl-6">{v} GB</b></li>)}</ul>
          </div>
        </Card>
      </div>
      <Card title="Backup History">
        <Table head={["Date & Time", "Backup Type", "Size", "Status", "Actions"]}>
          {hist.map((h, i) => (<TableRow key={i}><TableCell className="whitespace-normal">{h[0]}</TableCell><TableCell className="whitespace-normal">{h[1]}</TableCell><TableCell className="whitespace-normal">{h[2]}</TableCell><TableCell className="whitespace-normal"><Status>Success</Status></TableCell><TableCell className="whitespace-normal"><Button variant="ghost" type="button" onClick={() => show("Download started")} className="h-auto border-0 rounded-md bg-primary-50 px-2 py-1 text-[11px] font-bold text-primary hover:bg-primary-100">Download</Button></TableCell></TableRow>))}
        </Table>
      </Card>
    </div>
  );
}
