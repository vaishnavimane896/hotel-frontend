import { MotionCard } from "@/components/common/MotionCard";

export default function DashboardStatCards({
  stats,
}) {
  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <MotionCard
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -2 }}
              className="relative gap-0 p-4"
            >
              {/* Sparkline SVG faint background */}
              <svg viewBox="0 0 100 40" className="absolute bottom-2 right-2 h-10 w-20 opacity-30" aria-hidden>
                <path
                  d={idx === 0 ? "M0 32 C20 20 40 30 60 18 C80 6 90 14 100 8" :
                     idx === 1 ? "M0 34 C20 28 40 24 60 16 C80 8 90 12 100 4" :
                     idx === 2 ? "M0 30 C20 24 40 28 60 14 C80 4 90 10 100 6" :
                                "M0 36 C20 30 40 36 60 26 C80 16 90 24 100 18"}
                  fill="none"
                  stroke={idx === 0 ? "#2d5bff" : idx === 1 ? "#3B82F6" : idx === 2 ? "#10B981" : "#8B5CF6"}
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              <div className="flex items-start justify-between mb-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{stat.title}</p>
                <span className={`flex items-center justify-center h-8 w-8 rounded-xl ${stat.iconBg}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="text-2xl font-black text-foreground tracking-tight font-mono">{stat.value}</p>
              <p className={`text-[11px] font-semibold mt-1 ${stat.subtitleColor}`}>{stat.subtitle}</p>
            </MotionCard>
          );
        })}
      </div>
    </>
  );
}
