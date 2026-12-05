import { useState } from "react";
import { Check, ChefHat, ClipboardCheck, ShoppingBag, Store, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Button, buttonVariants } from "@/components/ui/button";
import SmartImage from "@/components/common/SmartImage";
import useOrderStats from "@/hooks/user/useOrderStats";
import useUserDishes from "@/hooks/user/useUserDishes";
import { USER_PATHS } from "@/routes/paths";
import { cn } from "@/lib/utils";
import Panel from "./Panel";
import OrderDetailsDialog from "./OrderDetailsDialog";

const STEPS = [
  { id: "New", label: "Placed", icon: ShoppingBag },
  { id: "Confirmed", label: "Confirmed", icon: ClipboardCheck },
  { id: "Preparing", label: "Preparing", icon: ChefHat },
  { id: "Ready", label: "Ready", icon: Store },
];
const fmtTime = (ms) => (ms ? new Date(ms).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) : "");

/** Horizontal progress stepper. Done steps get a tick, the current step a bigger pulsing icon. */
function Stepper({ order }) {
  const current = Math.max(0, STEPS.findIndex((s) => s.id === order.status));
  const fill = (current / (STEPS.length - 1)) * 75;
  const at = (status) => fmtTime(order.history?.find((h) => h.status === status)?.at);
  return (
    <ol className="relative grid grid-cols-4" aria-label="Order progress">
      <span className="absolute left-[12.5%] right-[12.5%] top-5 h-0.5 -translate-y-1/2 rounded-full bg-slate-200" aria-hidden />
      <motion.span aria-hidden className="absolute left-[12.5%] top-5 h-0.5 -translate-y-1/2 overflow-hidden rounded-full bg-primary" initial={{ width: 0 }} animate={{ width: `${fill}%` }} transition={{ duration: 1, delay: 0.3, ease: "easeOut" }} />
      {STEPS.map((s, i) => {
        const done = i < current;
        const now = i === current;
        const Icon = s.icon;
        return (
          <li key={s.id} className="relative flex flex-col items-center text-center" aria-current={now ? "step" : undefined}>
            <span className="relative grid h-10 place-items-center">
              {now ? <span className="absolute size-10 animate-ping rounded-full bg-primary/30 motion-reduce:animate-none" aria-hidden /> : null}
              {now ? (
                <span className="relative grid size-10 place-items-center rounded-full bg-primary text-white shadow-lg shadow-primary/40"><Icon className="size-5" aria-hidden="true" /></span>
              ) : (
                <span className={cn("relative grid size-7 place-items-center rounded-full border-2", done ? "border-primary bg-primary text-white" : "border-slate-300 bg-card")}>
                  {done ? <Check className="size-4" strokeWidth={3} aria-hidden="true" /> : null}
                </span>
              )}
            </span>
            <span className={cn("mt-2 text-[12.5px] font-bold leading-tight sm:text-[13px]", done || now ? "text-foreground" : "text-slate-400")}>{s.label}</span>
            <span className="mt-0.5 text-[11px] text-slate-400 sm:text-[11.5px]">{done || now ? at(s.id) : "—"}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** Live tracker for the customer's newest unfinished order (refreshes every 20 s through useMyOrders). */
export default function TrackOrder() {
  const { active, isLoading } = useOrderStats();
  const { byId } = useUserDishes();
  const [open, setOpen] = useState(false);
  const order = active[0];

  return (
    <Panel title="Track Your Order" icon={Truck} className="flex h-full flex-col" bodyClassName="flex flex-1 flex-col justify-between gap-5">
      {order ? (
        <>
          <Stepper order={order} />
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-primary-100 bg-[#f8fafc] p-3">
            <SmartImage src={byId[order.items[0]?.menuItemId]?.image} alt={order.name} className="size-12 shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1 basis-32">
              <p className="truncate text-[13.5px] font-bold text-foreground">{order.name}</p>
              <p className="text-xs text-muted-foreground">#{order.id} · {order.type}</p>
            </div>
            <Button onClick={() => setOpen(true)} className="h-9 rounded-xl px-4 text-[13px] font-bold shadow-md shadow-primary/25">View Order</Button>
          </div>
          <OrderDetailsDialog order={order} open={open} onOpenChange={setOpen} />
        </>
      ) : (
        <div className="grid flex-1 place-items-center rounded-2xl border border-dashed border-primary-200 px-4 py-10 text-center">
          <div>
            <Truck className="mx-auto size-8 text-primary/60" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-foreground">{isLoading ? "Checking your orders…" : "No order in progress"}</p>
            <p className="text-xs text-muted-foreground">When you place an order you can follow it here, live.</p>
            <Link to={USER_PATHS.menu} className={cn(buttonVariants({ variant: "outline" }), "mt-3 h-8 rounded-lg border-primary-200 text-xs font-bold text-primary")}>Order now</Link>
          </div>
        </div>
      )}
    </Panel>
  );
}
