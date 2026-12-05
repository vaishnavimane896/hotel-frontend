import { useState } from "react";
import { motion } from "motion/react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import AnimatedNumber from "@/components/common/AnimatedNumber";
import useTransactions from "@/hooks/user/useTransactions";
import { inr } from "@/lib/userData";

const PERIODS = { month: { label: "This Month" }, last: { label: "Last Month" }, year: { label: "This Year" } };

function inPeriod(iso, period) {
  const d = new Date(iso);
  const now = new Date();
  if (period === "year") return d.getFullYear() === now.getFullYear();
  const target = new Date(now.getFullYear(), now.getMonth() - (period === "last" ? 1 : 0), 1);
  return d.getFullYear() === target.getFullYear() && d.getMonth() === target.getMonth();
}

const COLORS = ["#f26513", "#fcc9a0", "#fde3cc"];
const R = 52;
const C = 2 * Math.PI * R;
const GAP = 4; // visual gap between arcs, in px of circumference

/** Donut of where this period's money went. Arcs animate when the period changes. */
export default function PaymentSummary() {
  const [period, setPeriod] = useState("month");
  const { transactions } = useTransactions();
  const rows = transactions.filter((t) => inPeriod(t.at, period));
  const parts = [
    { id: "food", label: "Food & drinks", amount: rows.reduce((n, t) => n + t.bill.subtotal, 0) },
    { id: "service", label: "Service charge", amount: rows.reduce((n, t) => n + t.bill.service, 0) },
    { id: "gst", label: "GST", amount: rows.reduce((n, t) => n + t.bill.gst, 0) },
  ];
  const total = parts.reduce((n, p) => n + p.amount, 0);

  let offset = 0;
  const arcs = parts.map((p, i) => {
    const share = total > 0 ? p.amount / total : 0;
    const len = Math.max(0, share * C - GAP);
    const arc = { ...p, len, offset, color: COLORS[i] };
    offset += share * C;
    return arc;
  });

  return (
    <SectionCard
      title="Payment Summary"
      action={
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger aria-label="Summary period" className="h-9 w-[128px] rounded-lg border-border bg-card text-[13px] font-medium">
            <SelectValue>{(v) => PERIODS[v]?.label}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {Object.entries(PERIODS).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}
          </SelectContent>
        </Select>
      }
    >
      <div className="flex items-center gap-5">
        <div className="relative size-[136px] shrink-0">
          <svg viewBox="0 0 136 136" className="size-full -rotate-90" role="img" aria-label={`Total spent ${inr(total)}`}>
            <circle cx="68" cy="68" r={R} fill="none" stroke="#fdf0e4" strokeWidth="14" />
            {arcs.map((a) => (
              <motion.circle
                key={a.id}
                cx="68" cy="68" r={R} fill="none" stroke={a.color} strokeWidth="14" strokeLinecap="round"
                strokeDashoffset={-a.offset}
                initial={{ strokeDasharray: `0 ${C}` }}
                animate={{ strokeDasharray: `${a.len} ${C}` }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </svg>
          <div className="absolute inset-0 grid place-content-center text-center">
            <span className="text-[22px] font-extrabold leading-none text-foreground tabular-nums"><AnimatedNumber value={total} format={(n) => inr(Math.round(n))} duration={0.7} /></span>
            <span className="mt-1 text-[11px] text-muted-foreground">Total Spent</span>
          </div>
        </div>
        <ul className="min-w-0 flex-1 space-y-2.5">
          {arcs.map((a) => (
            <li key={a.id} className="flex items-center gap-2 text-[13px]">
              <span className="size-2.5 shrink-0 rounded-full" style={{ background: a.color }} />
              <span className="flex-1 truncate text-slate-600">{a.label}</span>
              <span className="font-bold text-foreground tabular-nums">{inr(a.amount)}</span>
            </li>
          ))}
        </ul>
      </div>
    </SectionCard>
  );
}
