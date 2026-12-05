import { Check } from "lucide-react";
import { STEPS } from "@/components/pages/auth/register/registerConfig";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

/* ---------- Stepper: three equal columns, line fills as you progress ---------- */
export default function Stepper({ step }) {
  return (
    <ol className="mt-5 grid grid-cols-3">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const done = step > n;
        const active = step === n;
        const isLast = i === STEPS.length - 1;
        return (
          <li key={label} className="relative flex flex-col items-center">
            {!isLast && (
              <div className="absolute left-1/2 top-4 h-0.5 w-full -translate-y-1/2 overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  className="h-full bg-primary-600"
                  initial={false}
                  animate={{ width: done ? "100%" : "0%" }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                />
              </div>
            )}
            <motion.div
              initial={false}
              animate={{ scale: active ? 1.1 : 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className={cn(
                "relative z-10 grid h-8 w-8 place-items-center rounded-full border-2 text-sm font-bold transition-colors",
                done || active
                  ? "border-primary-600 bg-primary-600 text-white shadow-md shadow-primary-600/30"
                  : "border-slate-200 bg-white text-slate-500"
              )}
            >
              {done ? <Check className="h-4 w-4" /> : n}
            </motion.div>
            <span
              className={cn(
                "mt-2 text-[11px] font-bold uppercase tracking-wider",
                step >= n ? "text-primary-600" : "text-slate-500"
              )}
            >
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
