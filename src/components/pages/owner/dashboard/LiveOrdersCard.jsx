import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronRight, Wifi } from "lucide-react";
import DesignCard from "@/components/common/DesignCard";
import { OWNER_PATHS } from "@/routes/paths";
import { formatINR } from "@/components/pages/owner/dashboard/dashboardUtils";
import { motion } from "motion/react";
import { orderBill } from "@/lib/orderUtils";

export default function LiveOrdersCard({
  activeOrderFilter,
  filteredOrders,
  navigate,
  setActiveOrderFilter,
}) {
  return (
    <>
      <DesignCard
        index
        art={null}
        icon={Wifi}
        title="Live Kitchen Orders"
        desc="Real-time orders from dine-in, takeaway and online"
        padded={false}
        right={
          <Button variant="ghost" size="sm" onClick={() => navigate(OWNER_PATHS.orders)} className="h-8 gap-1 rounded-lg px-2 text-xs font-bold text-primary hover:bg-primary-50 hover:text-primary">
            View All <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        }
      >
        {/* Filter tabs */}
        <div className="flex items-center gap-1 px-5 py-3 border-b border-slate-50">
          {["All Orders", "Preparing", "Ready", "Completed"].map((f) => (
            <Button
              key={f}
              size="sm"
              variant="ghost"
              onClick={() => setActiveOrderFilter(f)}
              className={`h-8 px-3 rounded-lg text-xs font-semibold transition-all ${
                activeOrderFilter === f
                  ? "bg-primary text-white shadow-sm hover:bg-primary hover:text-white"
                  : "text-muted-foreground hover:bg-primary-50"
              }`}
            >
              {f}
            </Button>
          ))}
        </div>

        <div className="divide-y divide-primary-50">
          {filteredOrders.length === 0 && <p className="px-5 py-8 text-center text-xs text-slate-400">No orders match this view.</p>}
          {filteredOrders.map((order, idx) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="flex items-center gap-4 px-5 py-3.5 hover:bg-slate-50/50 transition-colors"
            >
              {/* Time */}
              <div className="w-16 shrink-0">
                <p className="text-xs font-mono font-semibold text-slate-700">{new Date(order.placedAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</p>
              </div>

              {/* Source badge */}
              <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${order.type === "Dine In" ? "bg-blue-100 text-blue-600" : order.type === "Room Service" ? "bg-violet-100 text-violet-600" : "bg-emerald-100 text-emerald-600"}`}>
                {order.source || order.type}
              </span>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-foreground truncate">
                  {order.id} &nbsp;
                  <span className="font-medium text-muted-foreground">Customer: {order.guestName || "Walk-in"}</span>
                </p>
                <p className="text-[11px] text-slate-400 truncate">• {order.items.map((item) => `${item.qty || item.quantity} × ${item.name}`).join(", ")}</p>
              </div>

              {/* Amount */}
              <span className="text-sm font-black text-primary font-mono shrink-0">
                {formatINR(orderBill(order).total)}
              </span>

              {/* Status */}
              <Badge
                className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                  ["Confirmed", "Preparing"].includes(order.status)
                    ? "bg-amber-100 text-amber-700 border border-amber-200"
                    : order.status === "Ready"
                    ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                    : "bg-slate-100 text-slate-600 border"
                }`}
              >
                {["Confirmed", "Preparing"].includes(order.status) ? "⟳ Preparing" : order.status === "Ready" ? "✓ Ready" : order.status}
              </Badge>
            </motion.div>
          ))}
        </div>
      </DesignCard>
    </>
  );
}
