import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Plus, ArrowRight, ChefHat, Briefcase, UtensilsCrossed, Wallet, Wine, Sparkles, Bike, ShieldCheck, Users, Trash2, KeyRound } from "lucide-react";
import { initialRoleCards, initialPermissionMatrix, PERMISSION_MODULES, PERMISSION_ACTIONS } from "@/data/staffDesignData";
import fallbackImg from "@/assets/hero-menu.jpg";
import { Panel, IconTile, Pill, SearchInput, PrimaryButton, GhostButton, Stagger, Rise, tones, inputCls } from "./staffUi";
import { Button } from "@/components/ui/button";
import useDebouncedValue from "@/hooks/useDebouncedValue";

const iconFor = { chef: ChefHat, manager: Briefcase, waiter: UtensilsCrossed, cashier: Wallet, bartender: Wine, cleaner: Sparkles, delivery: Bike, admin: ShieldCheck };
const img = (id) => `https://images.unsplash.com/${id}?w=600&q=70&auto=format&fit=crop`;
// Swap any of these URLs for your own photos. Unknown / custom roles use the local fallback.
const roleImage = {
  chef: img("photo-1577219491135-ce391730fb2c"),
  manager: img("photo-1414235077428-338989a2e8c0"),
  waiter: img("photo-1559339352-11d035aa65de"),
  cashier: img("photo-1556910103-1c02745aae4d"),
  bartender: img("photo-1517248135467-4c7edcad34c4"),
  cleaner: img("photo-1600565193348-f74bd3c7ccdf"),
  delivery: img("photo-1552566626-52f8b828add9"),
  admin: img("photo-1556910103-1c02745aae4d"),
};
const toneOrder = ["blue", "violet", "indigo", "orange", "amber", "rose", "emerald", "sky"];
const TOTAL_PERMS = PERMISSION_MODULES.length * PERMISSION_ACTIONS.length;

const permCount = (name) => {
  const m = initialPermissionMatrix[name];
  if (!m) return 0;
  return PERMISSION_MODULES.reduce((s, mod) => s + PERMISSION_ACTIONS.filter((a) => m[mod][a]).length, 0);
};

export default function RolesTab({ members = [] }) {
  const [roles, setRoles] = React.useState(initialRoleCards);
  const [search, setSearch] = React.useState("");
  const debouncedSearch = useDebouncedValue(search);
  const [creating, setCreating] = React.useState(false);
  const [viewing, setViewing] = React.useState(null);
  const [form, setForm] = React.useState({ name: "", desc: "" });

  const rolesWithLiveCounts = roles.map((role) => ({ ...role, members: members.filter((member) => member.role === role.name).length }));
  const shown = rolesWithLiveCounts.filter((r) => r.name.toLowerCase().includes(debouncedSearch.trim().toLowerCase()));
  const totalMembers = members.length;

  const create = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setRoles((prev) => [...prev, { id: `role-${Date.now()}`, name: form.name.trim(), members: 0, color: toneOrder[prev.length % toneOrder.length], desc: form.desc.trim() || "Custom role with its own access level." }]);
    setForm({ name: "", desc: "" });
    setCreating(false);
  };
  const deleteRole = (id) => { setRoles((prev) => prev.filter((r) => r.id !== id)); setViewing(null); };

  return (
    <Stagger className="space-y-5">
      <Rise>
        <Panel className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <SearchInput className="flex-1" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search roles..." />
            <div className="hidden items-center gap-2 text-xs text-muted-foreground md:flex"><Pill tone="orange">{roles.length} roles</Pill><Pill tone="blue">{totalMembers} members</Pill></div>
            <PrimaryButton onClick={() => setCreating(true)}><Plus className="h-4 w-4" /> Create Role</PrimaryButton>
          </div>
        </Panel>
      </Rise>

      {shown.length === 0 ? (
        <Rise><Panel className="border-dashed p-12 text-center text-sm text-muted-foreground">No roles match "{search}". Try a different name or create a new role.</Panel></Rise>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {shown.map((r) => {
            const Icon = iconFor[r.id] || Users;
            const t = tones[r.color] || tones.blue;
            const perms = permCount(r.name);
            return (
              <Rise key={r.id}>
                <div onClick={() => setViewing(r)} className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-card shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
                  <div className={`relative h-28 shrink-0 overflow-hidden bg-gradient-to-br ${t.band}`}>
                    <img
                      src={roleImage[r.id] || fallbackImg}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      onError={(e) => { if (!e.currentTarget.dataset.fb) { e.currentTarget.dataset.fb = "1"; e.currentTarget.src = fallbackImg; } else { e.currentTarget.style.display = "none"; } }}
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br opacity-55 mix-blend-multiply ${t.band}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  </div>
                  <div className="relative z-10 -mt-9 flex flex-1 flex-col px-5 pb-5">
                    <IconTile icon={Icon} tone={r.color} size="lg" className="shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 dark:ring-slate-900" />
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <h3 className="truncate text-base font-extrabold text-foreground dark:text-slate-100">{r.name}</h3>
                      <Pill tone="stone" dot>{r.members} {r.members === 1 ? "Member" : "Members"}</Pill>
                    </div>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground dark:text-slate-400">{r.desc}</p>

                    <div className="mt-4">
                      <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-muted-foreground"><span className="flex items-center gap-1"><KeyRound className="h-3 w-3" /> Access level</span><span className={t.text}>{perms}/{TOTAL_PERMS}</span></div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className={`h-full rounded-full ${t.bar}`} style={{ width: `${(perms / TOTAL_PERMS) * 100}%` }} /></div>
                    </div>

                    <Button variant="ghost" type="button" onClick={() => setViewing(r)} className={`h-auto border-0 justify-start mt-4 flex items-center gap-1 self-start rounded-lg text-xs font-bold ${t.text} focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary-500/20`}>
                      View Details <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </div>
              </Rise>
            );
          })}
        </div>
      )}

      <Dialog open={creating} onOpenChange={setCreating}>
        <DialogContent className="rounded-3xl bg-card p-6 sm:max-w-md dark:bg-slate-900">
          <DialogHeader><DialogTitle className="text-lg font-bold">Create role</DialogTitle><DialogDescription className="text-xs">Name the role now. Set its access in Permissions.</DialogDescription></DialogHeader>
          <form onSubmit={create} className="space-y-4">
            <div className="space-y-1.5"><Label htmlFor="role-name" className="text-xs font-semibold">Role name</Label><Input id="role-name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required className={inputCls} /></div>
            <div className="space-y-1.5"><Label htmlFor="role-desc" className="text-xs font-semibold">Description</Label><Textarea id="role-desc" rows={3} value={form.desc} onChange={(e) => setForm((f) => ({ ...f, desc: e.target.value }))} className="resize-none rounded-2xl text-sm" /></div>
            <DialogFooter className="gap-2"><GhostButton type="button" onClick={() => setCreating(false)} className="h-10 text-xs">Cancel</GhostButton><PrimaryButton type="submit" className="h-10 text-xs">Create role</PrimaryButton></DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(viewing)} onOpenChange={(o) => !o && setViewing(null)}>
        {viewing && (
          <DialogContent className="rounded-3xl bg-card p-6 sm:max-w-md dark:bg-slate-900">
            <DialogHeader>
              <div className="flex items-center gap-3">
                <IconTile icon={iconFor[viewing.id] || Users} tone={viewing.color} size="lg" />
                <div><DialogTitle className="text-lg font-extrabold">{viewing.name}</DialogTitle><DialogDescription className="text-xs">{viewing.members} {viewing.members === 1 ? "member" : "members"} · {permCount(viewing.name)} of {TOTAL_PERMS} permissions</DialogDescription></div>
              </div>
            </DialogHeader>
            <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/50 dark:text-slate-300">{viewing.desc}</p>
            <DialogFooter className="gap-2">
              <GhostButton onClick={() => deleteRole(viewing.id)} disabled={viewing.members > 0} className="h-10 text-xs text-rose-600"><Trash2 className="h-3.5 w-3.5" /> Delete role</GhostButton>
              <PrimaryButton onClick={() => setViewing(null)} className="h-10 text-xs">Close</PrimaryButton>
            </DialogFooter>
            {viewing.members > 0 && <p className="text-[11px] text-slate-400">Reassign this role's members before deleting it.</p>}
          </DialogContent>
        )}
      </Dialog>
    </Stagger>
  );
}
