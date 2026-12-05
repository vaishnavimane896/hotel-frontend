import useDebouncedValue from "@/hooks/useDebouncedValue";
import * as React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Plus, MoreHorizontal, ChevronLeft, ChevronRight, Mail, Phone, Building2, UserX, UserCheck, Trash2, Eye, X, Users, Plane } from "lucide-react";
import { ROLE_OPTIONS } from "@/data/staffDesignData";
import {
  Panel,
  Pill,
  UserAvatar,
  SearchInput,
  PrimaryButton,
  Stagger,
  Rise,
  roleTone,
  statusTone,
  selectTriggerCls,
  tones,
} from "./staffUi";
import { Button } from "@/components/ui/button";

const PAGE_SIZE = 5;

function pageNumbers(current, total) {
  if (total <= 6) return Array.from({ length: total }, (_, i) => i + 1);
  const list = [...new Set([1, 2, 3, total, current])].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  list.forEach((p, i) => {
    if (i && p - list[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}

export default function MembersTab({ members: incoming, onAddStaff }) {
  const [list, setList] = React.useState(incoming);
  const [search, setSearch] = React.useState("");
  const debouncedSearch = useDebouncedValue(search);
  const [role, setRole] = React.useState("all");
  const [status, setStatus] = React.useState("all");
  const [page, setPage] = React.useState(1);
  const [selectedIds, setSelectedIds] = React.useState([]);
  const [viewing, setViewing] = React.useState(null);

  React.useEffect(() => setList(incoming), [incoming]);

  const counts = React.useMemo(
    () => ({
      all: list.length,
      Active: list.filter((m) => m.status === "Active").length,
      "On Leave": list.filter((m) => m.status === "On Leave").length,
      Inactive: list.filter((m) => m.status === "Inactive").length,
    }),
    [list],
  );

  const filtered = React.useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return list.filter(
      (m) =>
        (!q || [m.name, m.id, m.role, m.email].some((v) => v.toLowerCase().includes(q))) &&
        (role === "all" || m.role === role) &&
        (status === "all" || m.status === status),
    );
  }, [list, debouncedSearch, role, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const from = filtered.length ? (current - 1) * PAGE_SIZE + 1 : 0;
  const to = Math.min(current * PAGE_SIZE, filtered.length);

  const allOnPage = rows.length > 0 && rows.every((r) => selectedIds.includes(r.id));
  const togglePage = () =>
    setSelectedIds((prev) => (allOnPage ? prev.filter((id) => !rows.some((r) => r.id === id)) : [...new Set([...prev, ...rows.map((r) => r.id)])]));
  const toggleOne = (id) => setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const withReset = (fn) => (v) => { fn(v); setPage(1); };
  const setStatusFor = (ids, s) => setList((prev) => prev.map((m) => (ids.includes(m.id) ? { ...m, status: s } : m)));
  const removeMany = (ids) => { setList((prev) => prev.filter((m) => !ids.includes(m.id))); setSelectedIds((prev) => prev.filter((x) => !ids.includes(x))); };

  const chips = [
    { key: "all", label: "All Staff", tone: "orange", icon: Users, hint: "Total team" },
    { key: "Active", label: "Active", tone: "emerald", icon: UserCheck, hint: "Working now" },
    { key: "On Leave", label: "On Leave", tone: "amber", icon: Plane, hint: "Away from duty" },
    { key: "Inactive", label: "Inactive", tone: "stone", icon: UserX, hint: "Not working" },
  ];

  return (
    <Stagger className="space-y-4">
      {/* status chips */}
      <Rise className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {chips.map((c) => {
          const on = status === c.key;
          const t = tones[c.tone];
          const Icon = c.icon;
          const share = counts.all ? Math.round((counts[c.key] / counts.all) * 100) : 0;
          return (
            <Button variant="ghost"
              key={c.key}
              type="button"
              onClick={() => withReset(setStatus)(c.key)}
              aria-pressed={on}
              className={`h-auto group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-4 text-left transition duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20 ${t.wash} ${
                on ? "border-transparent shadow-lg ring-2 ring-offset-0" : "border-slate-200/70 dark:border-slate-800"
              }`}
              style={on ? { boxShadow: `0 0 0 2px ${t.hex}, 0 14px 28px -14px ${t.hex}99` } : undefined}
            >
              <span className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-10" style={{ background: t.hex }} />
              <div className="relative flex items-start justify-between">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${t.tile}`}>
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ring-1 ring-inset ${t.soft}`}>{share}%</span>
              </div>
              <p className="relative mt-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground dark:text-slate-400">{c.label}</p>
              <p className="relative text-3xl font-extrabold leading-tight text-foreground dark:text-slate-100">{counts[c.key]}</p>
              <div className="relative mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-800">
                <div className={`h-full rounded-full transition-all duration-500 ${t.bar}`} style={{ width: `${share}%` }} />
              </div>
              <p className="relative mt-1.5 text-[10px] font-medium text-slate-400">{c.hint}</p>
            </Button>
          );
        })}
      </Rise>

      <Rise>
        <Panel className="p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <SearchInput className="flex-1" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search members by name, role, or ID..." />
            <Select value={role} onValueChange={withReset(setRole)}>
              <SelectTrigger aria-label="Filter by role" className={`${selectTriggerCls} lg:w-44`}><SelectValue placeholder="All Roles" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                {ROLE_OPTIONS.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}
              </SelectContent>
            </Select>
            <PrimaryButton onClick={onAddStaff}><Plus className="h-4 w-4" /> Add Staff</PrimaryButton>
          </div>

          {selectedIds.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl bg-slate-900 px-4 py-2.5 text-xs text-white dark:bg-slate-700">
              <span className="font-bold">{selectedIds.length} selected</span>
              <span className="mx-1 h-4 w-px bg-white/20" />
              <Button variant="ghost" type="button" onClick={() => setStatusFor(selectedIds, "Active")} className="h-auto border-0 justify-start flex items-center gap-1 rounded-lg px-2 py-1 font-semibold hover:bg-white/10"><UserCheck className="h-3.5 w-3.5" /> Activate</Button>
              <Button variant="ghost" type="button" onClick={() => setStatusFor(selectedIds, "Inactive")} className="h-auto border-0 justify-start flex items-center gap-1 rounded-lg px-2 py-1 font-semibold hover:bg-white/10"><UserX className="h-3.5 w-3.5" /> Deactivate</Button>
              <Button variant="ghost" type="button" onClick={() => removeMany(selectedIds)} className="h-auto border-0 justify-start flex items-center gap-1 rounded-lg px-2 py-1 font-semibold text-rose-300 hover:bg-white/10"><Trash2 className="h-3.5 w-3.5" /> Delete</Button>
              <Button variant="ghost" type="button" onClick={() => setSelectedIds([])} aria-label="Clear selection" className="h-auto border-0 ml-auto rounded-lg p-1 hover:bg-white/10"><X className="h-3.5 w-3.5" /></Button>
            </div>
          )}

          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50/80 hover:bg-slate-50/80 dark:bg-slate-800/50 dark:hover:bg-slate-800/50">
                  <TableHead className="w-10"><Checkbox checked={allOnPage} onCheckedChange={togglePage} aria-label="Select all on page" /></TableHead>
                  {["Name", "ID", "Role", "Department", "Status", "Joined"].map((h) => (
                    <TableHead key={h} className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{h}</TableHead>
                  ))}
                  <TableHead className="text-right text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.length === 0 && (
                  <TableRow><TableCell colSpan={8} className="py-14 text-center text-sm text-muted-foreground">No members match these filters. Clear the search or pick another role.</TableCell></TableRow>
                )}
                {rows.map((m) => (
                  <TableRow key={m.id} data-state={selectedIds.includes(m.id) ? "selected" : undefined} className="transition-colors hover:bg-primary-50/40 dark:hover:bg-slate-800/60">
                    <TableCell><Checkbox checked={selectedIds.includes(m.id)} onCheckedChange={() => toggleOne(m.id)} aria-label={`Select ${m.name}`} /></TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <UserAvatar name={m.name} src={m.avatarUrl} size="h-10 w-10" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-foreground dark:text-slate-100">{m.name}</p>
                          <p className="truncate text-[11px] text-slate-400">{m.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{m.id}</TableCell>
                    <TableCell><Pill tone={roleTone[m.role] || "stone"}>{m.role}</Pill></TableCell>
                    <TableCell className="text-sm text-slate-700 dark:text-slate-300">{m.dept}</TableCell>
                    <TableCell><Pill tone={statusTone[m.status] || "stone"} dot>{m.status}</Pill></TableCell>
                    <TableCell className="whitespace-nowrap text-xs text-muted-foreground">{m.joined}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger aria-label={`Actions for ${m.name}`} className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition hover:bg-slate-100 dark:hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20">
                          <MoreHorizontal className="h-4 w-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-44 rounded-2xl">
                          <DropdownMenuItem onClick={() => setViewing(m)} className="gap-2 text-xs"><Eye className="h-3.5 w-3.5" /> View profile</DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setStatusFor([m.id], m.status === "Inactive" ? "Active" : "Inactive")} className="gap-2 text-xs">
                            <UserX className="h-3.5 w-3.5" /> {m.status === "Inactive" ? "Activate" : "Deactivate"}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => removeMany([m.id])} className="gap-2 text-xs text-red-600"><Trash2 className="h-3.5 w-3.5" /> Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-muted-foreground">Showing <b className="text-foreground dark:text-slate-200">{from}–{to}</b> of <b className="text-foreground dark:text-slate-200">{filtered.length}</b> members</p>
            <nav className="flex items-center gap-1.5" aria-label="Pagination">
              <Button variant="ghost" type="button" disabled={current === 1} onClick={() => setPage(current - 1)} aria-label="Previous page" className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-slate-600 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"><ChevronLeft className="h-4 w-4" /></Button>
              {pageNumbers(current, totalPages).map((p, i) =>
                p === "…" ? <span key={`gap-${i}`} className="px-1 text-xs text-slate-400">…</span> : (
                  <Button variant="ghost" key={p} type="button" onClick={() => setPage(p)} aria-current={p === current ? "page" : undefined}
                    className={`h-9 min-w-9 rounded-xl px-2.5 text-xs font-bold transition ${p === current ? "bg-gradient-to-b from-primary-400 to-primary-600 text-white shadow-md shadow-primary-500/30" : "border border-border text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"}`}>{p}</Button>
                ),
              )}
              <Button variant="ghost" type="button" disabled={current === totalPages} onClick={() => setPage(current + 1)} aria-label="Next page" className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-slate-600 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"><ChevronRight className="h-4 w-4" /></Button>
            </nav>
          </div>
        </Panel>
      </Rise>

      <Dialog open={Boolean(viewing)} onOpenChange={(o) => !o && setViewing(null)}>
        {viewing && (
          <DialogContent className="overflow-hidden rounded-3xl bg-card p-0 sm:max-w-md dark:bg-slate-900">
            <div className={`h-20 bg-gradient-to-r ${tones[roleTone[viewing.role] || "orange"].band}`} />
            <div className="-mt-10 px-6 pb-6">
              <UserAvatar name={viewing.name} src={viewing.avatarUrl} size="h-20 w-20" className="ring-4" />
              <DialogHeader className="mt-3 text-left">
                <DialogTitle className="text-xl font-extrabold">{viewing.name}</DialogTitle>
                <DialogDescription className="flex items-center gap-2 text-xs"><Pill tone={roleTone[viewing.role] || "stone"}>{viewing.role}</Pill><Pill tone={statusTone[viewing.status] || "stone"} dot>{viewing.status}</Pill><span className="font-mono">{viewing.id}</span></DialogDescription>
              </DialogHeader>
              <dl className="mt-4 space-y-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-800/50 dark:text-slate-300">
                <div className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-primary-500" />{viewing.email}</div>
                <div className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-primary-500" />{viewing.phone}</div>
                <div className="flex items-center gap-2.5"><Building2 className="h-4 w-4 text-primary-500" />{viewing.dept} · Joined {viewing.joined}</div>
              </dl>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </Stagger>
  );
}
