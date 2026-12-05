import { useEffect, useRef } from "react";
import { Layers, Leaf, Star, UtensilsCrossed } from "lucide-react";
import { animate, motion, useReducedMotion } from "motion/react";

function CountUp({ value, decimals = 0 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduce) { el.textContent = value.toFixed(decimals); return undefined; }
    const c = animate(0, value, { duration: 1, ease: "easeOut", onUpdate: (v) => { el.textContent = v.toFixed(decimals); } });
    return () => c.stop();
  }, [value, decimals, reduce]);
  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}

/** Four calm summary cards: peach icon bubble + number + label. */
export default function MenuStats({ dishes = [], categories = [] }) {
  const avg = dishes.length ? dishes.reduce((n, d) => n + d.rating, 0) / dishes.length : 0;
  const stats = [
    { icon: UtensilsCrossed, value: dishes.length, label: "Total Dishes" },
    { icon: Layers, value: Math.max(0, categories.length - 1), label: "Categories" },
    { icon: Leaf, value: dishes.filter((d) => d.veg).length, label: "Veg Dishes" },
    { icon: Star, value: avg, decimals: 1, label: "Avg. Rating" },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((s, i) => (
        <motion.div key={s.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} whileHover={{ y: -3 }} transition={{ duration: 0.35, delay: 0.05 + i * 0.07 }}
          className="flex items-center gap-4 rounded-3xl border border-slate-200/70 bg-card px-5 py-4 transition-shadow hover:shadow-[0_14px_30px_-20px_rgba(26,64,230,0.4)]">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary-100 text-primary"><s.icon className="size-6" aria-hidden="true" /></span>
          <div className="leading-tight">
            <p className="text-[26px] font-extrabold tracking-tight text-foreground tabular-nums"><CountUp value={s.value} decimals={s.decimals} /></p>
            <p className="text-[13px] text-muted-foreground">{s.label}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
