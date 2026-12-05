import { CountUp, Plant } from "@/components/pages/auth/AuthFormKit";
import { Store } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

/* ---------- Laptop preview with a self-drawing revenue line ---------- */
export default function LaptopPreview() {
  return (
    <motion.div
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="relative mx-auto w-[78%] max-w-[420px]"
    >
      <div className="overflow-hidden rounded-t-2xl border-[6px] border-slate-800 bg-white shadow-2xl shadow-primary-300/50">
        <div className="flex">
          <aside className="w-24 space-y-1 border-r border-slate-100 bg-slate-50 p-2.5">
            <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold">
              <Store className="h-3 w-3 text-primary-600" /> DINEFLOW
            </div>
            {["Dashboard", "Orders", "Menu", "Inventory", "Staff", "Reports"].map((l, i) => (
              <div
                key={l}
                className={cn(
                  "rounded-md px-2 py-1 text-[10px]",
                  i === 0 ? "bg-primary-600 text-white" : "text-slate-500"
                )}
              >
                {l}
              </div>
            ))}
          </aside>
          <div className="flex-1 p-2.5">
            <p className="text-[11px] font-semibold">Restaurant Dashboard</p>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-slate-50 p-1.5">
                <p className="text-[9px] text-slate-400">Today's Orders</p>
                <p className="text-sm font-bold"><CountUp to={142} /></p>
              </div>
              <div className="rounded-lg bg-slate-50 p-1.5">
                <p className="text-[9px] text-slate-400">Revenue</p>
                <p className="text-sm font-bold"><CountUp to={28450} prefix="₹" /></p>
              </div>
            </div>
            <svg viewBox="0 0 200 56" className="mt-2 w-full">
              <motion.path
                d="M0 48 C 30 38, 40 50, 70 36 S 120 28, 150 18 S 185 8, 200 6"
                fill="none"
                stroke="#2d5bff"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, delay: 0.6, ease: "easeOut" }}
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="-mx-2 h-2 rounded-b-xl bg-slate-300" />
      <Plant className="absolute -left-14 bottom-0 h-24 w-16" />
    </motion.div>
  );
}
