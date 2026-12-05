import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { CircleCheck, Heart, ShoppingBag, Star, TrendingDown, TrendingUp } from "lucide-react";
import { animate, motion, useReducedMotion } from "motion/react";
import { useUserStore } from "@/context/user/userDashboardStore";
import useOrderStats from "@/hooks/user/useOrderStats";
import useUserDishes from "@/hooks/user/useUserDishes";
import { USER_PATHS } from "@/routes/paths";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const ICONS = { orders: ShoppingBag, completed: CircleCheck, favourites: Heart, points: Star };
const TONES = {
  orange: { tile: "bg-primary-100 text-primary-500" },
  green: { tile: "bg-emerald-100 text-emerald-500" },
  rose: { tile: "bg-rose-100 text-rose-500" },
  blue: { tile: "bg-sky-100 text-sky-500" },
};

/** "↑ +12%" chip — green when up, red when down. */
function Trend({ value }) {
  const up = value >= 0;
  const Icon = up ? TrendingUp : TrendingDown;
  return (
    <span className={cn("inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[11px] font-bold tabular-nums", up ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-600")}>
      <Icon className="size-3" aria-hidden="true" />{up ? "+" : ""}{value}%
    </span>
  );
}

/** Number that counts up to its value (from the previous value if it changes later). */
function CountUp({ value }) {
  const ref = useRef(null);
  const from = useRef(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (reduce) { node.textContent = value; from.current = value; return undefined; }
    const controls = animate(from.current, value, {
      duration: 0.9,
      ease: "easeOut",
      onUpdate: (v) => { node.textContent = Math.round(v); },
      onComplete: () => { from.current = value; },
    });
    return () => controls.stop();
  }, [value, reduce]);
  return <span ref={ref}>0</span>;
}

/** Four summary tiles. Each one is a shortcut: orders → history, favourites → wishlist, points → rewards dialog. */
export default function StatsRow({ onOpenRewards }) {
  const favs = useUserStore((s) => s.favs);
  const { byId } = useUserDishes();
  const favCount = favs.filter((id) => byId[id]).length;
  const { orders, completed, points } = useOrderStats();
  const stats = [
    { id: "orders", icon: "orders", label: "Total orders", value: orders.length, tone: "orange", to: "orders" },
    { id: "completed", icon: "completed", label: "Completed", value: completed.length, tone: "green", to: "orders" },
    { id: "favourites", icon: "favourites", label: "Favourites", value: favCount, tone: "rose", to: "menu" },
    { id: "points", icon: "points", label: "Reward points", value: points, tone: "blue" },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 lg:grid-cols-4">
      {stats.map((s, i) => {
        const Icon = ICONS[s.icon];
        const value = s.value;
        const inner = (
          <>
            <motion.span whileHover={{ rotate: -8, scale: 1.08 }} className={cn("grid size-14 shrink-0 place-items-center rounded-2xl", TONES[s.tone].tile)}><Icon className="size-7" /></motion.span>
            <span className="min-w-0">
              <span className="block truncate text-xs font-medium text-muted-foreground">{s.label}</span>
              <span className="flex items-center gap-2">
                <span className="text-[28px] font-extrabold leading-tight tracking-tight text-foreground tabular-nums"><CountUp value={value} /></span>
                {s.trend != null ? <Trend value={s.trend} /> : null}
              </span>
            </span>
          </>
        );
        const cls = "flex w-full items-center gap-3.5 rounded-2xl p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
        return (
          <motion.div key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}>
            <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.985 }} transition={{ duration: 0.16 }}>
              <Card className="transition-shadow hover:shadow-md">
                {s.id === "points" ? (
                  <Button variant="unstyled" type="button" onClick={onOpenRewards} className={cls}>{inner}</Button>
                ) : (
                  <Link to={USER_PATHS[s.to]} className={cls}>{inner}</Link>
                )}
              </Card>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
