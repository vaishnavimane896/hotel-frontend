import {
  AlertTriangle,
  ArrowUp,
  CheckCircle2,
  IndianRupee,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import DesignCard from "@/components/common/DesignCard";
import { inr } from "@/lib/orderUtils";

export default function OrdersSummaryBar({
  lateOnly,
  setLateOnly,
  stats,
}) {
  return (
    <>
      <DesignCard plain padded={false} className="px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary">
              <IndianRupee className="h-[18px] w-[18px]" />
            </span>
            <div className="leading-tight">
              <p className="text-[11px] font-medium text-muted-foreground">Today&apos;s F&amp;B Sales</p>
              <p className="flex items-center gap-2 text-xl font-extrabold text-foreground">
                {inr(stats.revenue)}
                {stats.growth !== null && <span
                  title="vs yesterday"
                  className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[10px] font-bold ${stats.growth >= 0 ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}
                >
                  <ArrowUp className={`h-3 w-3 ${stats.growth < 0 ? "rotate-180" : ""}`} />
                  {Math.abs(stats.growth).toFixed(1)}%
                </span>}
              </p>
            </div>
          </div>

          <div className="flex-1" />

          <Button variant="ghost"
            type="button"
            onClick={() => setLateOnly((v) => !v)}
            className={`h-auto border-0 justify-start flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              stats.delayed ? "bg-rose-50 text-rose-600 hover:bg-rose-100" : "bg-emerald-50 text-emerald-700"
            } ${lateOnly ? "ring-2 ring-rose-300" : ""}`}
          >
            {stats.delayed ? <AlertTriangle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
            {stats.delayed ? `${stats.delayed} order${stats.delayed > 1 ? "s" : ""} running late` : "All orders on time"}
          </Button>
        </div>
      </DesignCard>
    </>
  );
}
