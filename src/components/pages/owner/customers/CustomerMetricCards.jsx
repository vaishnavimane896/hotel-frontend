import { MotionCard } from "@/components/common/MotionCard";
import {
  RefreshCw,
  Star,
  UserPlus,
  Users,
} from "lucide-react";

export default function CustomerMetricCards({
  metrics,
}) {
  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Customers", value: metrics.total, sub: "Live count", sub2: "All saved profiles", icon: Users, tone: "orange" },
          { label: "New Customers", value: metrics.newCust, sub: "Live count", sub2: "New customer type", icon: UserPlus, tone: "emerald" },
          { label: "Repeat Customers", value: metrics.returning, sub: "Live count", sub2: "Returning, non-VIP guests", icon: RefreshCw, tone: "blue" },
          { label: "VIP Customers", value: metrics.vip, sub: "Live count", sub2: "Profiles tagged VIP", icon: Star, tone: "purple" },
        ].map((s, i) => {
          const Icon = s.icon;
          const tones = {
            orange: { bg: "", chip: "bg-primary-100 text-primary-600", sub: "text-emerald-600" },
            emerald: { bg: "", chip: "bg-emerald-100 text-emerald-600", sub: "text-emerald-600" },
            blue: { bg: "", chip: "bg-blue-100 text-blue-600", sub: "text-emerald-600" },
            purple: { bg: "", chip: "bg-purple-100 text-purple-600", sub: "text-emerald-600" },
          };
          const t = tones[s.tone];
          return (
            <MotionCard
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`relative gap-0 p-4 ${t.bg}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{s.label}</p>
                  <p className="text-3xl font-black text-foreground mt-1 font-mono">{s.value}</p>
                  <p className={`text-[11px] font-bold mt-0.5 ${t.sub}`}>{s.sub}</p>
                  <p className="text-[10px] text-slate-400">{s.sub2}</p>
                </div>
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${t.chip}`}>
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            </MotionCard>
          );
        })}
      </div>
    </>
  );
}
