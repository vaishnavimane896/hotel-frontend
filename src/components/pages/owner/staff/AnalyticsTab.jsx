import useNow from "@/hooks/useNow";
import * as React from "react";
import { AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Users, UserCheck, UserPlus, Briefcase, LineChart, PieChart as PieIcon } from "lucide-react";
import { Panel, PanelHeader, IconTile, Stagger, Rise, CountUp, tones } from "./staffUi";

const tooltipStyle = { borderRadius: 14, border: "1px solid #e2e8f0", fontSize: 12, boxShadow: "0 12px 30px -12px rgba(0,0,0,.25)" };
const axisProps = { tickLine: false, axisLine: false, tick: { fontSize: 11, fill: "#64748b" } };
const PALETTE = ["#3B82F6", "#2d5bff", "#8B5CF6", "#10B981", "#F59E0B", "#EF4444", "#0EA5E9", "#EC4899"];
const MONTH_FMT = new Intl.DateTimeFormat("en-US", { month: "short", year: "2-digit" });

/** Everything here is computed from the saved staff records; nothing is invented. */
export default function AnalyticsTab({ members = [] }) {
  const now = useNow();
  const stats = React.useMemo(() => {
    const monthAgo = now - 30 * 864e5;
    const dated = members.map((m) => ({ ...m, ts: new Date(m.joined).getTime() })).filter((m) => Number.isFinite(m.ts));
    const roles = {};
    members.forEach((m) => { roles[m.role || "Other"] = (roles[m.role || "Other"] || 0) + 1; });
    const roleData = Object.entries(roles).map(([name, value], i) => ({ name, value, color: PALETTE[i % PALETTE.length] }));
    const byMonth = new Map();
    dated.sort((a, b) => a.ts - b.ts).forEach((m) => {
      const k = MONTH_FMT.format(m.ts);
      byMonth.set(k, (byMonth.get(k) || 0) + 1);
    });
    let running = 0;
    const trend = [...byMonth.entries()].map(([month, n]) => ({ month, count: (running += n) }));
    return {
      total: members.length,
      active: members.filter((m) => m.status === "Active").length,
      onLeave: members.filter((m) => m.status === "On Leave").length,
      recent: dated.filter((m) => m.ts >= monthAgo).length,
      roleData,
      trend,
    };
  }, [members, now]);

  if (members.length === 0) {
    return (
      <Rise>
        <Panel className="p-10 text-center text-sm text-muted-foreground">Analytics appear here once you add staff members.</Panel>
      </Rise>
    );
  }

  const cards = [
    { label: "Total Staff", value: stats.total, Icon: Users, tone: "blue" },
    { label: "Active", value: stats.active, Icon: UserCheck, tone: "emerald" },
    { label: "On Leave", value: stats.onLeave, Icon: Briefcase, tone: "violet" },
    { label: "Joined in last 30 days", value: stats.recent, Icon: UserPlus, tone: "rose" },
  ];

  return (
    <Stagger className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, Icon, tone }) => (
          <Rise key={label}>
            <div className={`group flex items-center gap-4 rounded-3xl border border-slate-200/70 bg-gradient-to-br p-5 shadow-sm dark:border-slate-800 ${tones[tone].wash}`}>
              <IconTile icon={Icon} tone={tone} size="lg" />
              <div>
                <p className="text-xs font-semibold text-muted-foreground dark:text-slate-400">{label}</p>
                <p className="text-3xl font-extrabold leading-tight text-foreground dark:text-slate-100"><CountUp value={value} /></p>
              </div>
            </div>
          </Rise>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Rise>
          <Panel className="h-full">
            <PanelHeader art="none" icon={LineChart} title="Staff Count Trend" subtitle="Cumulative headcount by joining month" />
            <div className="h-60 p-3">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats.trend} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="staffArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2d5bff" stopOpacity={0.35} /><stop offset="100%" stopColor="#2d5bff" stopOpacity={0} /></linearGradient>
                  </defs>
                  <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 5" vertical={false} />
                  <XAxis dataKey="month" {...axisProps} />
                  <YAxis allowDecimals={false} {...axisProps} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="count" name="Staff" stroke="#2d5bff" strokeWidth={3} fill="url(#staffArea)" dot={{ r: 4, fill: "#fff", stroke: "#2d5bff", strokeWidth: 2 }} activeDot={{ r: 6 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </Rise>

        <Rise>
          <Panel className="h-full">
            <PanelHeader art="none" icon={PieIcon} tone="violet" title="Role Distribution" subtitle="Share of team by role" />
            <div className="flex flex-col items-center gap-4 p-4 sm:flex-row">
              <div className="relative h-44 w-44 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={stats.roleData} dataKey="value" nameKey="name" innerRadius={54} outerRadius={80} paddingAngle={3} cornerRadius={6} stroke="none">
                      {stats.roleData.map((r) => <Cell key={r.name} fill={r.color} />)}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><span className="text-3xl font-extrabold text-foreground dark:text-slate-100">{stats.total}</span><span className="text-[11px] font-semibold text-muted-foreground">Staff</span></div>
              </div>
              <ul className="w-full flex-1 space-y-2.5 text-xs">
                {stats.roleData.map((r) => (
                  <li key={r.name}>
                    <div className="mb-1 flex items-center gap-2 text-slate-600 dark:text-slate-300"><span className="h-2.5 w-2.5 rounded-full" style={{ background: r.color }} /><span className="flex-1 font-medium">{r.name}</span><span className="font-bold text-foreground dark:text-slate-100">{r.value} <span className="font-medium text-slate-400">({Math.round((r.value / stats.total) * 100)}%)</span></span></div>
                    <div className="h-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full" style={{ width: `${(r.value / stats.total) * 100}%`, background: r.color }} /></div>
                  </li>
                ))}
              </ul>
            </div>
          </Panel>
        </Rise>
      </div>
    </Stagger>
  );
}
