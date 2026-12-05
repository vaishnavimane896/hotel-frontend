import { useMemo, useState } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import useNow from "@/hooks/useNow";
import useOrderStats from "@/hooks/user/useOrderStats";
import { inr } from "@/lib/userData";
import { cn } from "@/lib/utils";
import Panel from "./Panel";

const DAY = 86_400_000;
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const niceMax = (v) => { if (v <= 0) return 100; const step = v > 2000 ? 1000 : v > 500 ? 250 : 100; return Math.ceil(v / step) * step; };

/** Real spending (completed orders): daily bars for 7 days, weekly bars for 30. Follows the hero's range picker. */
export default function AnalyticsCard({ range }) {
  const { completed } = useOrderStats();
  const now = useNow();
  const [hover, setHover] = useState(null);
  const weekly = range === "Last 30 Days";

  const d = useMemo(() => {
    const startOfToday = new Date(now).setHours(0, 0, 0, 0);
    const buckets = weekly ? 4 : 7;
    const size = weekly ? 7 * DAY : DAY;
    const windowStart = startOfToday + DAY - buckets * size;
    const values = Array(buckets).fill(0);
    let previous = 0;
    completed.forEach((o) => {
      if (o.date >= windowStart && o.date <= now) values[Math.min(buckets - 1, Math.floor((o.date - windowStart) / size))] += o.total;
      else if (o.date >= windowStart - buckets * size && o.date < windowStart) previous += o.total;
    });
    const total = values.reduce((a, b) => a + b, 0);
    const labels = weekly ? values.map((_, i) => `Wk ${i + 1}`) : values.map((_, i) => DAYS[new Date(windowStart + i * DAY).getDay()]);
    return { values, total, labels, trend: previous > 0 ? Math.round(((total - previous) / previous) * 100) : null };
  }, [completed, weekly, now]);

  const max = niceMax(Math.max(...d.values));
  const ticks = [1, 0.75, 0.5, 0.25, 0].map((t) => Math.round(max * t));
  const last = d.values.length - 1;
  const TrendIcon = d.trend != null && d.trend < 0 ? TrendingDown : TrendingUp;

  return (
    <Panel title="Spending Analytics" icon={TrendingUp} className="flex h-full flex-col" bodyClassName="flex flex-1 flex-col">
      <p className="text-xs font-medium text-muted-foreground">Total spent · {range}</p>
      <div className="mt-0.5 flex items-center gap-2">
        <span className="text-[26px] font-extrabold tabular-nums tracking-tight text-foreground">{inr(d.total)}</span>
        {d.trend != null ? (
          <span className={cn("inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[11px] font-bold", d.trend < 0 ? "bg-rose-100 text-rose-700" : "bg-emerald-100 text-emerald-700")}><TrendIcon className="size-3" aria-hidden="true" />{d.trend > 0 ? "+" : ""}{d.trend}%</span>
        ) : null}
      </div>
      {d.total === 0 ? <p className="mt-1 text-xs text-muted-foreground">No completed orders in this period yet.</p> : null}

      <div className="mt-4 flex flex-1 gap-2" role="img" aria-label={`Spending by ${weekly ? "week" : "day"}, ${range}: ${inr(d.total)} in total`}>
        <div className="flex flex-col justify-between pb-0.5 text-[10.5px] font-medium tabular-nums text-slate-400" aria-hidden="true">
          {ticks.map((t) => <span key={t}>{t >= 1000 ? `${t / 1000}K` : t}</span>)}
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="relative flex min-h-32 flex-1 items-end gap-2 border-b border-border">
            {d.values.map((v, i) => (
              <div key={`${range}-${i}`} className="relative flex h-full flex-1 items-end" onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                {hover === i ? <span className="absolute -top-6 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-1.5 py-0.5 text-[10.5px] font-semibold text-white">{inr(v)}</span> : null}
                <motion.div initial={{ height: 0 }} animate={{ height: `${(v / max) * 100}%` }} transition={{ duration: 0.7, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }} className={cn("w-full origin-bottom rounded-t-md transition-colors", i === last ? "bg-gradient-to-t from-primary-500 to-primary-400" : hover === i ? "bg-primary-300" : "bg-primary-200")} />
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex gap-2 text-center text-[10.5px] font-medium text-muted-foreground" aria-hidden="true">
            {d.labels.map((l, i) => <span key={`${l}-${i}`} className="flex-1">{l}</span>)}
          </div>
        </div>
      </div>
    </Panel>
  );
}
