import { Crown, ShoppingBag, TrendingUp, Wallet } from "lucide-react";
import AnimatedNumber from "@/components/common/AnimatedNumber";
import { MotionCard } from "@/components/common/MotionCard";
import useOrderStats from "@/hooks/user/useOrderStats";
import { inr } from "@/lib/userData";
import { cn } from "@/lib/utils";

const TONES = {
  orange: "bg-primary-100 text-primary-500",
  blue: "bg-sky-100 text-sky-500",
  violet: "bg-violet-100 text-violet-500",
  amber: "bg-amber-100 text-amber-500",
};

/** Four spend summary tiles, computed from the customer's completed orders. */
export default function PaymentStats() {
  const { spent, completed, avg, points } = useOrderStats();
  const stats = [
    { id: "spent", icon: Wallet, tone: "orange", label: "Total spent", value: spent, money: true, hint: "Completed orders, incl. taxes" },
    { id: "orders", icon: ShoppingBag, tone: "blue", label: "Paid orders", value: completed.length, hint: "Completed so far" },
    { id: "avg", icon: TrendingUp, tone: "violet", label: "Average order", value: avg, money: true, hint: "Per completed order" },
    { id: "points", icon: Crown, tone: "amber", label: "Reward points", value: points, hint: "1 point per ₹10 spent" },
  ];
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <MotionCard key={s.id} whileHover={{ y: -3 }} transition={{ duration: 0.16 }} className="flex-row items-center gap-3.5 p-4">
            <span className={cn("grid size-14 shrink-0 place-items-center rounded-2xl", TONES[s.tone])}><Icon className="size-6" aria-hidden="true" /></span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-muted-foreground">{s.label}</p>
              <p className="text-[26px] font-extrabold leading-tight tracking-tight text-foreground tabular-nums">
                <AnimatedNumber value={s.value} format={s.money ? (n) => inr(Math.round(n)) : undefined} />
              </p>
              <p className="mt-0.5 truncate text-xs font-medium text-muted-foreground">{s.hint}</p>
            </div>
          </MotionCard>
        );
      })}
    </div>
  );
}
