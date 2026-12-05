import { AlertTriangle, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import DesignCard from "@/components/common/DesignCard";
import { OWNER_PATHS } from "@/routes/paths";
import { motion } from "motion/react";

export default function LowInventoryCard({
  inventoryAlerts,
  navigate,
}) {
  return (
    <>
      <DesignCard
        index
        art={null}
          icon={AlertTriangle}
        title="Low Inventory Alerts"
        desc="Items running low in stock"
        right={
          <Button variant="ghost" size="sm" onClick={() => navigate(OWNER_PATHS.inventory)} className="h-8 gap-1 rounded-lg px-2 text-xs font-bold text-primary hover:bg-primary-50 hover:text-primary">
            View Inventory <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        }
      >
        <div className="space-y-3">
          {inventoryAlerts.length === 0 && <p className="py-5 text-center text-xs text-slate-400">No low-stock items right now.</p>}
          {inventoryAlerts.map((alert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.06 }}
              className="flex items-center justify-between gap-4 p-3 rounded-xl bg-amber-50/60 border border-amber-100"
            >
              <div className="flex items-center gap-3">
                <span className={`h-2 w-2 rounded-full shrink-0 ${alert.severity === "high" ? "bg-rose-500" : "bg-amber-500"}`} />
                <div>
                  <p className="text-xs font-bold text-foreground">{alert.item}</p>
                </div>
              </div>
              <Badge className="text-[10px] font-bold bg-rose-100 text-rose-700 border border-rose-200 px-2.5 py-0.5 rounded-full shrink-0">
                {alert.qty}
              </Badge>
              <Button variant="ghost" size="xs" onClick={() => navigate(OWNER_PATHS.inventory)} className="shrink-0 text-[10px] font-bold text-primary hover:bg-primary-50 hover:text-primary">
                Low Stock
              </Button>
            </motion.div>
          ))}
        </div>
      </DesignCard>
    </>
  );
}
