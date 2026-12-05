import React from "react";
import { Check } from "lucide-react";
import { FLOW, fmtTime, statusLabel } from "@/lib/orderUtils";

/** Step tracker (wording follows the order type). */
export function OrderProgress({ order }) {
  const flowIdx = FLOW.indexOf(order.status);
  const completed = order.status === "Completed";
  const atOf = (s) => order.history?.find((h) => h.status === s)?.at;

  return (
    <div className="rounded-xl border border-slate-200/80 px-3 pb-2 pt-3">
      <div className="flex items-start">
        {FLOW.map((s, i) => {
          const done = i < flowIdx || completed;
          const current = i === flowIdx && !completed;
          const at = atOf(s);
          return (
            <React.Fragment key={s}>
              <div className="flex w-14 shrink-0 flex-col items-center gap-1 text-center">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold ${
                    done
                      ? "bg-primary-500 text-white"
                      : current
                        ? "bg-primary-100 text-primary-600 ring-2 ring-primary-500"
                        : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {done ? <Check className="h-3 w-3" /> : i + 1}
                </span>
                <span
                  className={`text-[9px] font-semibold leading-tight ${
                    done || current ? "text-foreground" : "text-slate-400"
                  }`}
                >
                  {statusLabel(s, order.type)}
                </span>
                <span className="h-3 text-[9px] text-slate-400">{at ? fmtTime(at) : ""}</span>
              </div>
              {i < FLOW.length - 1 && (
                <span
                  className={`mt-2.5 h-0.5 flex-1 rounded-full ${
                    i < flowIdx || completed ? "bg-primary-500" : "bg-slate-200"
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
