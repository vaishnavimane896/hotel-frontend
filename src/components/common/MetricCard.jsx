import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/**
 * MetricCard — KPI card (shared-ui <Card>) with a tinted icon chip used on Customers / Orders / Tables.
 *
 * - iconPosition "left"  → big icon chip on the left, optional arrow chip top-right
 * - iconPosition "right" → text on the left, icon chip on the right
 * - decor "sparkline" | "wave" | "none" — faint illustration at the bottom-right
 */
const TONES = {
  orange: { chip: "bg-primary-100 text-primary-500", stroke: "#2d5bff" },
  emerald: { chip: "bg-emerald-100 text-emerald-600", stroke: "#10B981" },
  blue: { chip: "bg-blue-100 text-blue-600", stroke: "#3B82F6" },
  slate: { chip: "bg-slate-200/80 text-slate-600", stroke: "#64748b" },
  purple: { chip: "bg-purple-100 text-purple-600", stroke: "#A855F7" },
  rose: { chip: "bg-rose-100 text-rose-500", stroke: "#F43F5E" },
  amber: { chip: "bg-amber-100 text-amber-600", stroke: "#F59E0B" },
  sky: { chip: "bg-sky-100 text-sky-600", stroke: "#0EA5E9" },
};

const SPARK_PATHS = [
  "M0 34 C14 30 22 16 36 22 C50 28 58 34 72 20 C84 10 92 8 100 4",
  "M0 36 C12 34 20 24 34 26 C48 28 58 14 72 18 C84 22 92 10 100 6",
  "M0 32 C14 36 24 20 38 26 C52 32 60 20 74 14 C86 9 94 8 100 5",
];

function Sparkline({ stroke, seed, small = false }) {
  const id = React.useId().replace(/:/g, "");
  const d = SPARK_PATHS[seed % SPARK_PATHS.length];
  return (
    <svg
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={small ? "h-9 w-24" : "h-12 w-28 sm:w-32"}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L100 40 L0 40 Z`} fill={`url(#${id})`} />
      <path d={d} fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Wave({ stroke }) {
  const id = React.useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 200 60"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 right-0 h-14 w-3/5"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.16" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d="M0 44 C30 20 60 54 100 34 C140 14 170 30 200 12 L200 60 L0 60 Z" fill={`url(#${id})`} />
    </svg>
  );
}

export default function MetricCard({
  icon: Icon,
  title,
  value,
  subtitle,
  tone = "orange",
  iconPosition = "right",
  decor = "none",
  arrow = false,
  compact = false,
  index = 0,
  onClick,
  active = false,
}) {
  const t = TONES[tone] || TONES.orange;
  const left = iconPosition === "left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="h-full"
    >
      <Card
        onClick={onClick}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={onClick ? (e) => (e.key === "Enter" || e.key === " ") && onClick() : undefined}
        className={cn(
          "relative h-full min-h-[104px] flex-row items-center gap-4",
          compact ? "gap-3 p-4" : "p-4 sm:p-5",
          onClick && "cursor-pointer transition hover:-translate-y-0.5 hover:shadow-md",
          active && "ring-2 ring-primary/40 ring-offset-1",
        )}
      >
        {decor === "wave" && <Wave stroke={t.stroke} />}

        {left && Icon && (
          <span className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl sm:h-16 sm:w-16 ${t.chip}`}>
            <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
          </span>
        )}

        <div className={`relative z-10 min-w-0 flex-1 ${decor === "sparkline" ? "sm:pr-24" : ""}`}>
          <p className={`font-semibold uppercase tracking-wide text-muted-foreground ${compact || decor === "spark-low" ? "whitespace-nowrap text-[10px]" : "text-[11px]"}`}>
            {title}
          </p>
          <p className="mt-0.5 text-3xl font-bold leading-tight tracking-tight text-foreground dark:text-slate-100">
            {value}
          </p>
          <p className={`mt-0.5 text-muted-foreground ${compact ? "whitespace-nowrap text-[11px]" : decor === "spark-low" ? "truncate text-xs" : "text-xs"}`}>{subtitle}</p>
        </div>

        {!left && Icon && (
          <span className={`relative z-10 flex shrink-0 items-center justify-center rounded-2xl ${compact ? "h-11 w-11" : "h-12 w-12 self-start sm:h-14 sm:w-14 sm:self-center"} ${t.chip}`}>
            <Icon className={compact ? "h-5 w-5" : "h-5 w-5 sm:h-6 sm:w-6"} />
          </span>
        )}

        {arrow && (
          <span className={`absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full ${t.chip}`}>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        )}

        {decor === "spark-low" && (
          <div className="pointer-events-none absolute bottom-9 right-4 z-0 opacity-50">
            <Sparkline stroke={t.stroke} seed={index} small />
          </div>
        )}

        {decor === "sparkline" && (
          <div className="pointer-events-none absolute bottom-3 right-3 z-0 opacity-90">
            <Sparkline stroke={t.stroke} seed={index} />
          </div>
        )}
      </Card>
    </motion.div>
  );
}
