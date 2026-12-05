import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BedDouble, Bike, ChevronDown, ClipboardList, Phone, RotateCcw, ShoppingBag, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePublicOrders } from "@/hooks/public/usePublicOrders";
import { usePublicCart } from "@/hooks/public/usePublicCart";
import { useCustomerMenu } from "@/hooks/useCustomerMenu";
import { usePublicUi } from "@/context/public/publicUiStore";
import { useBusiness } from "@/hooks/public/useBusiness";
import { PUBLIC_MENU } from "@/data/public/publicNav";
import { FLOW, SLA_MINUTES, elapsedMins, fmtTime, inr, isActive, orderBill, statusLabel } from "@/lib/orderUtils";
import { cn } from "@/lib/utils";
import { CHIP_ACTION, CHIP_DANGER, CardFooter, PanelCard, PanelDialog, PanelEmpty, PanelHeader, PanelPagination, PanelPill, PanelTabs } from "./panelUi";

const PAGE_SIZE = 4;

const TYPE_LABEL = { "Dine In": "Dine in", Takeaway: "Pickup", Delivery: "Delivery", "Room Service": "Room service" };
const TYPE_ICON = { "Dine In": Utensils, Takeaway: ShoppingBag, Delivery: Bike, "Room Service": BedDouble };

const TONE = {
  New: "bg-amber-100 text-amber-800",
  Confirmed: "bg-primary-100 text-primary-800",
  Preparing: "bg-primary-200/70 text-primary-900",
  Ready: "bg-emerald-100 text-emerald-800",
  Completed: "bg-slate-100 text-slate-600",
  Cancelled: "bg-red-100 text-red-700",
};

/** Only the states where the guest has to DO or KNOW something get a sentence. */
const READY_NOTE = {
  "Dine In": "A server is bringing it to your table",
  Takeaway: "Collect it at the counter",
  Delivery: "On its way to you",
};

/** "Today, 1:29 pm · Pickup · T-31" */
function metaLine(o, now) {
  const placed = new Date(o.placedAt);
  const day = placed.toDateString() === new Date(now).toDateString()
    ? "Today"
    : placed.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  const spot = o.type === "Takeaway" ? o.token : o.type === "Dine In" ? o.table : o.type === "Room Service" ? o.room && `Room ${o.room}` : "";
  return [`${day}, ${fmtTime(o.placedAt)}`, TYPE_LABEL[o.type] || o.type, spot].filter(Boolean).join(" · ");
}

/** The single line shown with the tracker (active) or under the header (cancelled / ready). */
function statusNote(o, now) {
  if (o.status === "Cancelled") return { text: o.cancelReason || "Cancelled" };
  if (o.status === "Ready") return { text: READY_NOTE[o.type] || "Ready" };
  if (!isActive(o)) return null;
  const left = SLA_MINUTES[o.type] - elapsedMins(o, now);
  return left > 0 ? { text: `About ${left} min to go` } : { text: "Taking longer than usual", late: true };
}

/** Five thin segments; the current step name on the left, the time hint on the right. */
function Tracker({ order, note }) {
  const idx = FLOW.indexOf(order.status);
  return (
    <div className="mt-2.5">
      <div
        className="grid grid-cols-5 gap-[3px]"
        role="progressbar"
        aria-label="Order progress"
        aria-valuemin={0}
        aria-valuemax={FLOW.length - 1}
        aria-valuenow={idx}
        aria-valuetext={statusLabel(order.status, order.type)}
      >
        {FLOW.map((s, i) => (
          <span key={s} className={cn("h-1 rounded-full", i <= idx ? "bg-primary" : "bg-muted", i === idx && "animate-pulse")} />
        ))}
      </div>
      <div className="mt-1.5 flex items-baseline justify-between gap-3 text-[11px]">
        <span className="font-medium">{statusLabel(order.status, order.type)}</span>
        {note && <span className={cn("text-right font-medium", note.late ? "text-amber-700" : "text-primary")}>{note.text}</span>}
      </div>
    </div>
  );
}

function OrderCard({ order, now, onCancel, onReorder, skipped, phoneHref }) {
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [cancelError, setCancelError] = useState("");
  const active = isActive(order);
  const note = statusNote(order, now);
  const Icon = TYPE_ICON[order.type] || ClipboardList;
  const count = order.items.reduce((n, l) => n + l.qty, 0);
  const rest = order.items.length - 1;

  return (
    <PanelCard>
      <div className="flex items-center gap-2.5">
        <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-[10px]", active ? "bg-accent text-primary" : "bg-muted text-muted-foreground")}><Icon className="size-4" /></span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold leading-tight">{order.id}</p>
          <p className="truncate text-[11px] text-muted-foreground">{metaLine(order, now)}</p>
        </div>
        <PanelPill label={statusLabel(order.status, order.type)} tone={TONE[order.status]} />
      </div>

      {active ? <Tracker order={order} note={note} /> : note && <p className="mt-2 text-xs text-muted-foreground">{note.text}</p>}

      <Button variant="unstyled"
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="mt-2 flex max-w-full items-center gap-1 rounded text-left text-xs text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <span className="truncate"><b className="font-medium text-foreground">{count} {count === 1 ? "item" : "items"}</b> · {order.items[0]?.name}{rest > 0 ? ` +${rest} more` : ""}</span>
        <ChevronDown className={cn("size-3.5 shrink-0 transition-transform", open && "rotate-180")} />
      </Button>
      {open && (
        <ul className="mt-1.5 space-y-1 border-l-2 pl-3 text-[13px]">
          {order.items.map((i, n) => (
            <li key={`${i.name}-${n}`} className="flex gap-2">
              <span className="w-7 shrink-0 tabular-nums text-muted-foreground">{i.qty} ×</span>
              <span className="min-w-0">
                {i.name}
                {i.notes?.length > 0 && <span className="ml-1.5 text-xs italic text-muted-foreground">({i.notes.join(", ")})</span>}
              </span>
            </li>
          ))}
        </ul>
      )}

      {skipped > 0 && (
        <p role="status" className="mt-2 text-xs text-amber-700">
          {skipped} item{skipped > 1 ? "s were" : " was"} no longer available and not added.
        </p>
      )}

      {cancelError && <p role="alert" className="mt-2 text-xs font-medium text-destructive">{cancelError}</p>}

      <CardFooter>
        <span className="text-sm font-semibold tabular-nums">{inr(orderBill(order).total)}</span>
        <div className="flex items-center gap-1.5">
          {!active && (
            <Button type="button" variant="outline" size="sm" onClick={() => onReorder(order)} className={cn(CHIP_ACTION, "text-primary hover:text-primary")}>
              <RotateCcw className="size-3" />Order again
            </Button>
          )}
          {active && phoneHref && (
            <Button nativeButton={false} render={<a href={phoneHref} />} variant="outline" size="sm" className={CHIP_ACTION}>
              <Phone className="size-3" />Call
            </Button>
          )}
          {order.status === "New" && (
            <Button
              type="button" variant="outline" size="sm"
              onClick={async () => {
                if (!confirm) { setConfirm(true); return; }
                const res = await onCancel(order.id);
                setConfirm(false);
                setCancelError(res.ok ? "" : res.message);
              }} onBlur={() => setConfirm(false)}
              className={cn(CHIP_ACTION, confirm ? "border-destructive bg-destructive text-white hover:bg-destructive/90 hover:text-white" : CHIP_DANGER)}
            >
              {confirm ? "Tap again to cancel" : "Cancel"}
            </Button>
          )}
        </div>
      </CardFooter>
    </PanelCard>
  );
}

/** "My orders": live tracker. Status comes from the same orders the kitchen updates in the owner dashboard. */
export default function MyOrdersSheet() {
  const { panel, openPanel, closePanel } = usePublicUi();
  const { mine, isLoading, isError, cancelOrder } = usePublicOrders();
  const { telHref: phoneHref } = useBusiness();
  const { add } = usePublicCart();
  const { byId } = useCustomerMenu();
  const navigate = useNavigate();
  const [tab, setTab] = useState("active");
  const [page, setPage] = useState(1);
  const [now, setNow] = useState(() => Date.now());
  const [skipped, setSkipped] = useState({});
  const bodyRef = useRef(null);

  useEffect(() => {
    if (panel !== "orders") return undefined;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(t);
  }, [panel]);

  const active = useMemo(() => mine.filter(isActive), [mine]);
  const past = useMemo(() => mine.filter((o) => !isActive(o)), [mine]);
  const list = tab === "active" ? active : past;
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const shown = list.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const goTo = (p) => { setPage(p); bodyRef.current?.scrollTo({ top: 0 }); };
  const changeTab = (t) => { setTab(t); goTo(1); };
  const browseMenu = () => { closePanel(); navigate(PUBLIC_MENU); };

  const reorder = (order) => {
    let missed = 0;
    order.items.forEach((it) => {
      const dish = byId.get(it.menuItemId);
      if (dish?.available) add(dish, it.qty, it.notes?.[0]);
      else missed += 1;
    });
    setSkipped((s) => ({ ...s, [order.id]: missed }));
    openPanel("cart");
  };

  return (
    <PanelDialog open={panel === "orders"} onOpenChange={(o) => !o && closePanel()}>
      <PanelHeader variant="slim" icon={ClipboardList} title="My orders" description="Track your orders and order your favourites again." />

      {isLoading ? (
        <div className="flex-1 overflow-y-auto bg-background p-5 text-center text-sm text-muted-foreground">Loading your orders…</div>
      ) : isError && mine.length === 0 ? (
        <div className="flex-1 overflow-y-auto bg-background p-5">
          <PanelEmpty icon={ClipboardList} title="Couldn't load your orders" description="Please check your connection and try again in a moment." />
        </div>
      ) : mine.length === 0 ? (
        <div className="flex-1 overflow-y-auto bg-background p-5">
          <PanelEmpty icon={ClipboardList} title="No orders yet" description="Orders you place will show up here.">
            <Button onClick={browseMenu} className="rounded-full px-5">Browse menu</Button>
          </PanelEmpty>
        </div>
      ) : (
        <>
          <PanelTabs
            value={tab}
            onChange={changeTab}
            tabs={[{ value: "active", label: "Active", count: active.length }, { value: "past", label: "Past", count: past.length }]}
          />
          <div ref={bodyRef} className="flex-1 overflow-y-auto bg-background p-3">
            {list.length === 0 ? (
              <PanelEmpty
                icon={ClipboardList}
                title={tab === "active" ? "No active orders" : "No past orders"}
                description={tab === "active" ? "Orders you place will show up here." : "Completed and cancelled orders will show up here."}
              />
            ) : (
              <ul className="space-y-2.5">
                {shown.map((o) => (
                  <OrderCard key={o.id} order={o} now={now} onCancel={cancelOrder} onReorder={reorder} skipped={skipped[o.id] || 0} phoneHref={phoneHref} />
                ))}
              </ul>
            )}
          </div>
          <PanelPagination page={current} totalPages={totalPages} onPageChange={goTo} totalItems={list.length} pageSize={PAGE_SIZE} />
        </>
      )}
    </PanelDialog>
  );
}
