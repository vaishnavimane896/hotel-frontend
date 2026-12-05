import { Button } from "@/components/ui/button";
import { ChevronRight, LayoutGrid } from "lucide-react";
import DesignCard from "@/components/common/DesignCard";
import { OWNER_PATHS } from "@/routes/paths";
import { motion } from "motion/react";
import { tableCardBg, tableStatusColor } from "@/components/pages/owner/dashboard/dashboardUtils";

export default function TableStatusCard({
  navigate,
  tablesSnapshot,
}) {
  return (
    <>
      <DesignCard
        index
        art={null}
        icon={LayoutGrid}
        title="Table Status"
        desc="Live floor snapshot"
        className="flex flex-col"
        right={
          <Button variant="ghost" size="sm" onClick={() => navigate(OWNER_PATHS.tables)} className="h-8 gap-1 rounded-lg px-2 text-xs font-bold text-primary hover:bg-primary-50 hover:text-primary">
            View Floor <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        }
      >
        <div className="flex-1">
    
          <div className="grid grid-cols-3 grid-rows-3 gap-2 h-full">
            {tablesSnapshot.length === 0 && <p className="col-span-3 py-6 text-center text-xs text-slate-400">No tables have been added.</p>}
            {tablesSnapshot.map((table, idx) => (
              <motion.div
                key={table.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.03 }}
                className={`p-2.5 rounded-xl border text-center flex flex-col items-center justify-center ${tableCardBg(table.status)}`}
              >
                <div className="flex items-center justify-center mb-1">
                  <span className="text-lg">🪑</span>
                </div>
                <p className="text-[10px] font-bold text-foreground">{table.name}</p>
                <p className="text-[9px] text-slate-400">{table.seats} seats</p>
                <span className={`mt-1 inline-block text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${tableStatusColor(table.status)}`}>
                  {table.status}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </DesignCard>
    </>
  );
}
