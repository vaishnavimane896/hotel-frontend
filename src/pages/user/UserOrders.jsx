import { useMemo, useState } from "react";
import { ClipboardList, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { MotionPage } from "@/components/common/motion";
import SmartImage from "@/components/common/SmartImage";
import StatusBadge from "@/components/common/StatusBadge";
import PageHeader from "@/components/pages/user/shared/PageHeader";
import OrderDetailsDialog from "@/components/pages/user/dashboard/OrderDetailsDialog";
import { STATUS_KEY, useReorder } from "@/components/pages/user/dashboard/RecentOrders";
import { useCancelMyOrder } from "@/api/guestApi";
import { useUserStore } from "@/context/user/userDashboardStore";
import useOrderStats from "@/hooks/user/useOrderStats";
import useUserDishes from "@/hooks/user/useUserDishes";
import usePageTitle from "@/lib/usePageTitle";
import { getErrorMessage } from "@/lib/api";
import { formatDate, inr } from "@/lib/userData";
import { USER_PATHS } from "@/routes/paths";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "all", label: "All", test: () => true },
  { id: "active", label: "In progress", test: (o) => ["New", "Confirmed", "Preparing", "Ready"].includes(o.status) },
  { id: "completed", label: "Completed", test: (o) => o.status === "Completed" },
  { id: "cancelled", label: "Cancelled", test: (o) => o.status === "Cancelled" },
];

/** /dashboard/user/orders: every order the customer has placed, with receipt, reorder and cancel. */
export default function UserOrders() {
  usePageTitle("My orders");
  const { orders, isLoading, isError } = useOrderStats();
  const { byId } = useUserDishes();
  const reorder = useReorder();
  const cancel = useCancelMyOrder();
  const showToast = useUserStore((s) => s.showToast);
  const [tab, setTab] = useState("all");
  const [selectedId, setSelectedId] = useState(null);

  const rows = useMemo(() => orders.filter(TABS.find((t) => t.id === tab).test), [orders, tab]);
  const selected = orders.find((o) => o.id === selectedId) || null;

  const doCancel = () => cancel.mutate(selected.id, {
    onSuccess: () => showToast("Order cancelled"),
    onError: (err) => showToast(getErrorMessage(err)),
  });

  return (
    <MotionPage className="space-y-5">
      <PageHeader crumb="Orders" title="My" accent="Orders" subtitle="Track, review and reorder everything you have ordered." />
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter orders">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={cn("h-9 rounded-full border px-4 text-[13px] font-bold transition-colors", tab === t.id ? "border-primary bg-primary text-white" : "border-border bg-card text-slate-600 hover:bg-primary-50")}>
            {t.label} <span className="opacity-70">{orders.filter(t.test).length}</span>
          </button>
        ))}
      </div>

      {isError ? <p role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">We couldn’t load your orders. Please refresh in a moment.</p> : null}
      {rows.length === 0 && !isError ? (
        <div className="grid place-items-center rounded-3xl border border-dashed border-primary-200 bg-card px-4 py-16 text-center">
          <ClipboardList className="size-9 text-primary/60" aria-hidden="true" />
          <p className="mt-3 text-sm font-bold text-foreground">{isLoading ? "Loading your orders…" : tab === "all" ? "You haven’t placed any orders yet" : "Nothing here yet"}</p>
          <Link to={USER_PATHS.menu} className={cn(buttonVariants(), "mt-4 h-10 rounded-xl px-5 font-bold")}>Browse the menu</Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {rows.map((o) => (
            <li key={o.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200/70 bg-card p-3 sm:gap-4 sm:p-4">
              <SmartImage src={byId[o.items[0]?.menuItemId]?.image} alt={o.name} className="size-14 shrink-0 rounded-xl sm:size-16" />
              <div className="min-w-0 flex-1 basis-40">
                <p className="truncate text-[15px] font-bold text-foreground">{o.name}</p>
                <p className="truncate text-xs text-muted-foreground">#{o.id} · {formatDate(o.date)} · {o.type}</p>
                <div className="mt-1.5"><StatusBadge status={STATUS_KEY[o.status] || "pending"} label={o.status} className="h-5 rounded-full text-[10px]" /></div>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="text-base font-extrabold tabular-nums text-foreground">{inr(o.total)}</span>
                <Button variant="outline" size="icon" onClick={() => reorder(o)} aria-label={`Reorder ${o.name}`} title="Reorder" className="rounded-lg"><RotateCcw className="size-4" aria-hidden="true" /></Button>
                <Button variant="outline" onClick={() => setSelectedId(o.id)} className="h-8 rounded-lg px-3 text-xs font-bold">Details</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <OrderDetailsDialog order={selected} open={!!selected} onOpenChange={(o) => !o && setSelectedId(null)} onReorder={selected ? () => { reorder(selected); setSelectedId(null); } : undefined} onCancel={doCancel} cancelling={cancel.isPending} />
    </MotionPage>
  );
}
