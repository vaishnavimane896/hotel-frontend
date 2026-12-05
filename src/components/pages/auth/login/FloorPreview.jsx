import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Utensils, BarChart3, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BrandMark, CountUp } from "@/components/pages/auth/AuthFormKit";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const TABLES = ["T1", "T2", "T3", "T4", "T5", "T6"];

/* Live floor preview: the highlight slides between tables, stats count up */
export function FloorPreview() {
  const [active, setActive] = useState("T4");

  useEffect(() => {
    const id = setInterval(
      () => setActive((t) => TABLES[(TABLES.indexOf(t) + 1) % TABLES.length]),
      2200
    );
    return () => clearInterval(id);
  }, []);

  const stats = [
    { icon: Utensils, label: "Orders", node: <CountUp to={142} /> },
    { icon: BarChart3, label: "Revenue", node: <CountUp to={28450} prefix="₹" /> },
    { icon: Users, label: "Covers", node: <CountUp to={186} /> },
  ];

  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="rounded-3xl border border-white bg-white/85 p-3.5 shadow-2xl shadow-primary-300/40 backdrop-blur"
    >
      <div className="mb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-800">
          <BrandMark className="h-5 w-5 rounded-md" /> DINEFLOW
        </div>
        <Badge variant="success" className="gap-1 text-[10px]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          Live
        </Badge>
      </div>

      <div className="grid grid-cols-[1fr_auto] gap-3">
        <div>
          <p className="mb-1.5 text-[11px] font-semibold text-slate-500">
            Floor – Main Hall
          </p>
          <div className="grid grid-cols-3 gap-2">
            {TABLES.map((t) => (
              <Button variant="unstyled"
                key={t}
                type="button"
                onClick={() => setActive(t)}
                className={cn(
                  "relative grid h-11 place-items-center rounded-xl border text-[11px] font-semibold transition-colors",
                  active === t
                    ? "border-transparent text-primary-700"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                )}
              >
                {active === t && (
                  <motion.span
                    layoutId="login-active-table"
                    className="absolute inset-0 rounded-xl border-2 border-primary-600 bg-primary-50"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{t}</span>
              </Button>
            ))}
          </div>
        </div>

        <div className="w-24 space-y-1.5 text-xs">
          <p className="text-[11px] font-semibold text-slate-500">Today</p>
          {stats.map(({ icon: Icon, label, node }) => (
            <div key={label} className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2 py-1.5">
              <Icon className="h-3.5 w-3.5 text-primary-600" />
              <div className="leading-tight">
                <p className="text-[9px] text-slate-400">{label}</p>
                <p className="text-[11px] font-bold text-slate-800">{node}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
