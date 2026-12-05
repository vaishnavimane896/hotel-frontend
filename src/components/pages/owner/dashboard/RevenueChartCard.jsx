import { Button } from "@/components/ui/button";
import DesignCard from "@/components/common/DesignCard";
import { DesignSelect } from "@/components/common/DesignForm";
import { formatINR } from "@/components/pages/owner/dashboard/dashboardUtils";
import { motion } from "motion/react";

export default function RevenueChartCard({
  currentChartData,
  fmtAxis,
  isRev,
  metric,
  niceMax,
  setMetric,
  setTimePeriod,
  ticks,
  timePeriod,
}) {
  return (
    <>
      <DesignCard
        index
        art={null}
        title="Revenue & Orders"
        desc="Track your daily revenue and order trends"
        right={
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-primary-50 p-1 rounded-xl text-xs">
              {[["revenue", "Revenue"], ["orders", "Orders"]].map(([k, l]) => (
                <Button
                  key={k}
                  size="sm"
                  variant="ghost"
                  onClick={() => setMetric(k)}
                  className={`h-7 px-3 rounded-lg font-semibold ${metric === k ? "bg-primary text-white hover:bg-primary hover:text-white" : "text-slate-600"}`}
                >
                  {l}
                </Button>
              ))}
            </div>
            <DesignSelect
              value={timePeriod}
              onChange={setTimePeriod}
              size="sm"
              className="h-9 w-32 text-xs"
              options={[
                { value: "today", label: "Today" },
                { value: "week", label: "Last 7 Days" },
                { value: "month", label: "This Month" },
              ]}
            />
          </div>
        }
        className="flex flex-col"
      >
        <div className="flex flex-1 flex-col">
          {/* Plot area: fixed height so bar % heights always resolve */}
          <div className="relative h-60 pl-12">
            {/* Gridlines + Y-axis labels */}
            {ticks.map((t, i) => (
              <div key={i} className="absolute inset-x-0 flex items-center" style={{ top: `${i * 25}%` }}>
                <span className="w-12 shrink-0 pr-2 text-right font-mono text-[10px] text-slate-400 -translate-y-1/2">{fmtAxis(t)}</span>
                <span className={`h-px flex-1 ${i === 4 ? "bg-slate-200" : "border-t border-dashed border-slate-200/80"}`} />
              </div>
            ))}
            {/* Bars */}
            <div className="relative flex h-full items-end justify-around gap-2 px-2">
              {currentChartData.map((d, i) => {
                const pct = Math.max((d[metric] / niceMax) * 100, 2);
                return (
                  <div key={d.time} className="group relative flex h-full flex-1 items-end justify-center">
                    <span className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded-md bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-white opacity-0 transition-opacity group-hover:opacity-100" style={{ bottom: `${pct}%` }}>
                      {isRev ? formatINR(d.revenue) : `${d.orders} orders`}
                    </span>
                    <motion.div
                      key={`${timePeriod}-${metric}`}
                      initial={{ height: 0 }}
                      animate={{ height: `${pct}%` }}
                      transition={{ duration: 0.5, delay: i * 0.06 }}
                      className="w-full max-w-[36px] cursor-pointer rounded-t-lg bg-gradient-to-t from-primary to-amber-400 shadow-sm transition-[filter] group-hover:brightness-110"
                    />
                  </div>
                );
              })}
            </div>
          </div>
          {/* X-axis labels */}
          <div className="flex justify-around gap-2 pl-12 pr-0 pt-2">
            {currentChartData.map((d) => (
              <span key={d.time} className="flex-1 px-2 text-center text-[11px] font-medium text-muted-foreground">{d.time}</span>
            ))}
          </div>
          {/* Legend */}
          <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-muted-foreground">
            <span className="inline-block h-2 w-4 rounded-full bg-gradient-to-r from-primary to-amber-400" />
            {isRev ? "Revenue (₹)" : "Orders"}
          </div>
        </div>
      </DesignCard>
    </>
  );
}
