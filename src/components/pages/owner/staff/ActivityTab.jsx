import * as React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, LogIn, LogOut, UtensilsCrossed, ShoppingCart, UserCog, Trash2, UserPlus, Globe, Activity } from "lucide-react";
import { ACTIVITY_TYPES } from "@/data/staffDesignData";
import { Panel, IconTile, Pill, UserAvatar, SearchInput, Stagger, Rise, selectTriggerCls, tones } from "./staffUi";
import useDebouncedValue from "@/hooks/useDebouncedValue";

const icons = { login: LogIn, logout: LogOut, menu: UtensilsCrossed, order: ShoppingCart, profile: UserCog, delete: Trash2, staff: UserPlus };

// "Aug 20, 2026 10:24 AM" -> { day: "Aug 20, 2026", clock: "10:24 AM" }
const splitTime = (t) => {
  const parts = t.split(" ");
  return { day: parts.slice(0, 3).join(" "), clock: parts.slice(3).join(" ") };
};

export default function ActivityTab({ logs = [], members = [] }) {
  const [search, setSearch] = React.useState("");
  const debouncedSearch = useDebouncedValue(search);
  const [type, setType] = React.useState("all");
  const [staff, setStaff] = React.useState("all");

  const staffNames = React.useMemo(() => [...new Set(logs.map((l) => l.staff))], [logs]);
  const avatarOf = (name) => members.find((m) => m.name === name)?.avatarUrl || "";

  const shown = logs.filter((l) => {
    const q = debouncedSearch.trim().toLowerCase();
    return (
      (type === "all" || l.type === type) &&
      (staff === "all" || l.staff === staff) &&
      (!q || [l.staff, l.details, ACTIVITY_TYPES[l.type]?.label, l.ip].some((v) => v?.toLowerCase().includes(q)))
    );
  });

  const groups = shown.reduce((acc, l) => {
    const { day } = splitTime(l.time);
    (acc[day] = acc[day] || []).push(l);
    return acc;
  }, {});

  const summary = [
    { label: "Total events", value: logs.length, tone: "orange", icon: Activity },
    { label: "Logins", value: logs.filter((l) => l.type === "login").length, tone: "emerald", icon: LogIn },
    { label: "Menu changes", value: logs.filter((l) => l.type === "menu" || l.type === "delete").length, tone: "amber", icon: UtensilsCrossed },
    { label: "Orders", value: logs.filter((l) => l.type === "order").length, tone: "blue", icon: ShoppingCart },
  ];

  return (
    <Stagger className="space-y-5">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {summary.map((s) => (
          <Rise key={s.label}>
            <div className={`flex items-center gap-3 rounded-3xl border border-slate-200/70 bg-gradient-to-br p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-800 ${tones[s.tone].wash}`}>
              <IconTile icon={s.icon} tone={s.tone} />
              <div><p className="text-2xl font-extrabold leading-none text-foreground dark:text-slate-100">{s.value}</p><p className="mt-1 text-[11px] font-semibold text-muted-foreground">{s.label}</p></div>
            </div>
          </Rise>
        ))}
      </div>

      <Rise>
        <Panel className="p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <SearchInput className="flex-1" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search activities..." />
            <Select value={type} onValueChange={setType}>
              <SelectTrigger aria-label="Filter by activity" className={`${selectTriggerCls} lg:w-48`}><SelectValue placeholder="All Activities" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Activities</SelectItem>
                {Object.entries(ACTIVITY_TYPES).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={staff} onValueChange={setStaff}>
              <SelectTrigger aria-label="Filter by staff" className={`${selectTriggerCls} lg:w-48`}><SelectValue placeholder="All Staff" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Staff</SelectItem>
                {staffNames.map((n) => <SelectItem key={n} value={n}>{n}</SelectItem>)}
              </SelectContent>
            </Select>
            <div className="flex h-11 items-center gap-2 whitespace-nowrap rounded-2xl border border-border bg-card px-4 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <Calendar className="h-4 w-4 text-primary-500" /> Aug 01, 2026 – Aug 31, 2026
            </div>
          </div>

          <div className="mt-5 space-y-5">
            {shown.length === 0 && <p className="py-12 text-center text-sm text-muted-foreground">No activity matches these filters. Widen the search or reset the dropdowns.</p>}
            {Object.entries(groups).map(([day, items]) => (
              <section key={day} aria-label={day}>
                <div className="mb-2 flex items-center gap-3">
                  <Pill tone="orange">{day}</Pill>
                  <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                  <span className="text-[11px] text-slate-400">{items.length} {items.length === 1 ? "event" : "events"}</span>
                </div>
                <ul className="space-y-2">
                  {items.map((l) => {
                    const meta = ACTIVITY_TYPES[l.type];
                    const Icon = icons[l.type];
                    return (
                      <li key={l.id} className="group flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-slate-200/70 bg-slate-50/50 p-3 transition hover:border-primary-200 hover:bg-card hover:shadow-md dark:border-slate-800 dark:bg-slate-800/30 dark:hover:bg-slate-800">
                        <IconTile icon={Icon} tone={meta.tone === "emerald" ? "emerald" : meta.tone} />
                        <div className="min-w-0 flex-1 basis-56">
                          <p className="text-sm font-bold text-foreground dark:text-slate-100">{meta.label}</p>
                          <p className="truncate text-xs text-muted-foreground dark:text-slate-400">{l.details}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <UserAvatar name={l.staff} src={avatarOf(l.staff)} size="h-8 w-8" />
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{l.staff}</span>
                        </div>
                        <span className="w-20 text-xs font-semibold text-muted-foreground">{splitTime(l.time).clock}</span>
                        <span className="flex items-center gap-1 font-mono text-[11px] text-slate-400"><Globe className="h-3 w-3" />{l.ip}</span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Showing {shown.length} of {logs.length} activities</p>
        </Panel>
      </Rise>
    </Stagger>
  );
}
