import { Button } from "@/components/ui/button";
import DesignCard from "@/components/common/DesignCard";
import { Flame } from "lucide-react";
import { OWNER_PATHS } from "@/routes/paths";
import { formatINR } from "@/components/pages/owner/dashboard/dashboardUtils";
import { motion } from "motion/react";

export default function TopDishesCard({
  navigate,
  topDishes,
}) {
  return (
    <>
      <DesignCard
        index
        art={null}
          icon={Flame}
        title="Top Performing Dishes"
        desc="Your best selling dishes"
        right={
          <Button variant="ghost" size="sm" onClick={() => navigate(OWNER_PATHS.menu)} className="h-8 gap-1 rounded-lg px-2 text-xs font-bold text-primary hover:bg-primary-50 hover:text-primary">View All</Button>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          {topDishes.length === 0 && <p className="col-span-2 py-6 text-center text-xs text-slate-400">Dish performance will appear after orders are recorded.</p>}
          {topDishes.map((dish, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className="flex items-center gap-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary-200 transition-all"
            >
              <div className="relative shrink-0">
                <span className="absolute -top-1 -left-1 z-10 h-5 w-5 rounded-full bg-primary text-white text-[9px] font-black flex items-center justify-center">
                  #{dish.rank}
                </span>
                {dish.img ? (
                  <img src={dish.img} alt={dish.name} className="h-12 w-12 rounded-xl object-cover border border-border" />
                ) : (
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card text-slate-300"><Flame className="h-5 w-5" /></span>
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-foreground leading-tight truncate">{dish.name}</p>
                <p className="text-[10px] text-slate-400">{dish.orders} orders</p>
                <p className="text-xs font-black text-primary font-mono">{formatINR(dish.revenue)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </DesignCard>
    </>
  );
}
