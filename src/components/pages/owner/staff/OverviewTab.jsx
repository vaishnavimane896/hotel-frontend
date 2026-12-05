import * as React from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Users,
  UserCheck,
  Briefcase,
  Repeat,
  Megaphone,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Download,
  Building2,
  Clock,
} from "lucide-react";
import { DEPARTMENTS, initialAnnouncements } from "@/data/staffDesignData";
import { usePersistentCollection } from "@/lib/usePersistentCollection";
import {
  Panel,
  PanelHeader,
  IconTile,
  Pill,
  PrimaryButton,
  GhostButton,
  Stagger,
  Rise,
  CountUp,
  tones,
  inputCls,
} from "./staffUi";
import { Button } from "@/components/ui/button";

const metricMeta = [
  { icon: Users, tone: "blue" },
  { icon: UserCheck, tone: "emerald" },
  { icon: Briefcase, tone: "orange" },
  { icon: Repeat, tone: "violet" },
];

const departmentTone = { Service: "blue", Kitchen: "orange", Bar: "amber", "Front Desk": "emerald", Management: "violet", Housekeeping: "rose", Logistics: "sky" };

const categoryTone = { Policy: "violet", General: "blue", Urgent: "rose" };
const emptyForm = { title: "", desc: "", content: "", category: "General" };

export default function OverviewTab({ members = [] }) {
  const [announcements, setAnnouncements] = usePersistentCollection("staff-announcements", initialAnnouncements);
  const [selected, setSelected] = React.useState(null);
  const [adding, setAdding] = React.useState(false);
  const [form, setForm] = React.useState(emptyForm);

  const setField = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const departments = React.useMemo(() => DEPARTMENTS.map((name) => ({
    name,
    count: members.filter((member) => member.dept === name || member.department === name).length,
    tone: departmentTone[name] || "stone",
  })).filter((department) => department.count > 0), [members]);
  const totalStaff = members.length;
  const activeStaff = members.filter((member) => member.status === "Active").length;
  const onLeave = members.filter((member) => member.status === "On Leave").length;
  const inactive = members.filter((member) => member.status === "Inactive").length;
  const overviewMetrics = [
    { label: "Total Headcount", value: totalStaff, note: "Saved staff records", trend: "up" },
    { label: "Active Roster", value: activeStaff, note: "Status: Active", trend: "up" },
    { label: "On Leave", value: onLeave, note: "Status: On Leave", trend: "warn" },
    { label: "Inactive Staff", value: inactive, note: "Status: Inactive", trend: "down-good" },
  ];

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.desc.trim()) return;
    setAnnouncements((prev) => [
      {
        id: `ANN-${Date.now()}`,
        ...form,
        author: "Restaurant Owner",
        date: new Date().toLocaleDateString("en-IN", { month: "short", day: "2-digit", year: "numeric" }),
      },
      ...prev,
    ]);
    setForm(emptyForm);
    setAdding(false);
  };

  const downloadReport = () => {
    const rows = [["Metric", "Value", "Note"], ...overviewMetrics.map((m) => [m.label, m.value, m.note])];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "staff-overview.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Stagger className="space-y-5">
      <Rise className="flex flex-wrap items-center justify-end gap-2.5">
        <GhostButton onClick={downloadReport} className="h-10 px-4 text-xs"><Download className="h-3.5 w-3.5" /> Download Report</GhostButton>
        <PrimaryButton onClick={() => setAdding(true)} className="h-10 px-4 text-xs"><Plus className="h-3.5 w-3.5" /> New Announcement</PrimaryButton>
      </Rise>

      {/* ---- metrics ---- */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {overviewMetrics.map((m, i) => {
          const meta = metricMeta[i];
          const t = tones[meta.tone];
          const down = m.trend === "down-good";
          const TrendIcon = down ? ArrowDownRight : ArrowUpRight;
          return (
            <Rise key={m.label}>
              <div className={`group relative h-full overflow-hidden rounded-3xl border border-slate-200/70 bg-gradient-to-br p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 ${t.wash}`}>
                <div className="flex items-start justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground dark:text-slate-400">{m.label}</span>
                  <IconTile icon={meta.icon} tone={meta.tone} className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                </div>
                <p className="mt-3 text-4xl font-extrabold tracking-tight text-foreground dark:text-slate-100"><CountUp value={m.value} /></p>
                <Pill tone={m.trend === "warn" ? "amber" : meta.tone} className="mt-3">
                  <TrendIcon className="h-3 w-3" /> {m.note}
                </Pill>
              </div>
            </Rise>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        {/* ---- announcements ---- */}
        <Rise>
          <Panel className="h-full overflow-hidden">
            <PanelHeader art="none"
              icon={Megaphone}
              title="Organization Announcements"
              subtitle="Latest policy updates, technical notices, and HR bulletins."
              right={<Pill tone="orange" dot>{announcements.length} Active Bulletins</Pill>}
            />
            <ul className="space-y-3 p-4 sm:p-5">
              {announcements.length === 0 && (
                <li className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm text-muted-foreground">No announcements yet. Use "New Announcement" to post one for your team.</li>
              )}
              {announcements.map((a) => {
                const tone = categoryTone[a.category] || "blue";
                return (
                  <li key={a.id}>
                    <Button variant="ghost"
                      type="button"
                      onClick={() => setSelected(a)}
                      className="h-auto justify-start group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-50/60 p-4 text-left transition hover:-translate-y-0.5 hover:border-primary-200 hover:bg-card hover:shadow-lg dark:border-slate-800 dark:bg-slate-800/40 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20"
                    >
                      <span className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${tones[tone].band}`} />
                      <IconTile icon={Megaphone} tone={tone} size="md" />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400"><Clock className="h-3 w-3" />{a.date}</span>
                          <Pill tone={tone}>{a.category}</Pill>
                        </span>
                        <span className="mt-1 block truncate text-sm font-bold text-foreground dark:text-slate-100">{a.title}</span>
                        <span className="block truncate text-xs text-muted-foreground dark:text-slate-400">{a.desc}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1 text-xs font-bold text-primary-600">
                        View details <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Button>
                  </li>
                );
              })}
            </ul>
          </Panel>
        </Rise>

        {/* ---- departments ---- */}
        <Rise>
          <Panel className="h-full">
            <PanelHeader art="none" icon={Building2} tone="violet" title="Team by Department" subtitle={`${totalStaff} people across ${departments.length} teams`} />
            <ul className="space-y-4 p-5">
              {departments.length === 0 && <li className="text-center text-sm text-muted-foreground">Add staff members to see the team breakdown.</li>}
              {departments.map((d) => (
                <li key={d.name}>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{d.name}</span>
                    <span className="font-bold text-foreground dark:text-slate-100">{d.count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className={`h-full rounded-full ${tones[d.tone].bar}`} style={{ width: `${totalStaff ? (d.count / totalStaff) * 100 * 2.2 : 0}%`, maxWidth: "100%" }} />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </Rise>
      </div>

      {/* ---- dialogs ---- */}
      <Dialog open={Boolean(selected)} onOpenChange={(o) => !o && setSelected(null)}>
        {selected && (
          <DialogContent className="rounded-3xl bg-card p-6 sm:max-w-lg dark:bg-slate-900">
            <DialogHeader>
              <div className="flex items-center gap-2"><Pill tone={categoryTone[selected.category] || "blue"}>{selected.category}</Pill><span className="text-[11px] text-slate-400">{selected.date}</span></div>
              <DialogTitle className="text-lg font-bold text-foreground dark:text-slate-100">{selected.title}</DialogTitle>
              <DialogDescription className="text-xs">Posted by {selected.author}</DialogDescription>
            </DialogHeader>
            <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/50 dark:text-slate-300">{selected.content || selected.desc}</p>
            <div className="flex justify-end"><PrimaryButton onClick={() => setSelected(null)} className="h-10 text-xs">Close</PrimaryButton></div>
          </DialogContent>
        )}
      </Dialog>

      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent className="rounded-3xl bg-card p-6 sm:max-w-lg dark:bg-slate-900">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">New announcement</DialogTitle>
            <DialogDescription className="text-xs">Share an update with your whole team.</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-1.5"><Label htmlFor="ann-title" className="text-xs font-semibold">Title</Label><Input id="ann-title" name="title" value={form.title} onChange={setField} required className={inputCls} /></div>
            <div className="space-y-1.5"><Label htmlFor="ann-desc" className="text-xs font-semibold">Short summary</Label><Input id="ann-desc" name="desc" value={form.desc} onChange={setField} required className={inputCls} /></div>
            <div className="space-y-1.5"><Label htmlFor="ann-content" className="text-xs font-semibold">Full message</Label><Textarea id="ann-content" name="content" rows={4} value={form.content} onChange={setField} className="resize-none rounded-2xl text-sm" /></div>
            <DialogFooter className="gap-2">
              <GhostButton type="button" onClick={() => setAdding(false)} className="h-10 text-xs">Cancel</GhostButton>
              <PrimaryButton type="submit" className="h-10 text-xs">Post announcement</PrimaryButton>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </Stagger>
  );
}
