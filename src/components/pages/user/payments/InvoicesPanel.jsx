import { FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import { fmtDateTime } from "@/data/user/userPaymentsData";
import useTransactions from "@/hooks/user/useTransactions";
import { inr } from "@/lib/userData";
import { handleInvoice } from "./TransactionHistory";
import { USER_PATHS } from "@/routes/paths";

/** Quick download list for the latest invoices. */
export default function InvoicesPanel() {
  const { transactions } = useTransactions();
  return (
    <SectionCard
      title="Invoices & Receipts"
      description="Download invoices for your past orders."
      action={<Link to={USER_PATHS.orders} className="rounded-md text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">View All</Link>}
    >
      <ul className="divide-y divide-slate-100">
        {transactions.length === 0 ? <li className="py-6 text-center text-xs text-muted-foreground">Invoices for completed orders will appear here.</li> : null}
        {transactions.slice(0, 3).map((t) => (
          <li key={t.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-50 text-primary"><FileText className="size-[18px]" /></span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-foreground">#{t.id}</p>
              <p className="text-xs text-muted-foreground">{fmtDateTime(t.at).date}</p>
            </div>
            <span className="text-[13px] font-bold text-foreground tabular-nums">{inr(t.amount)}</span>
            <Button variant="outline" onClick={() => handleInvoice(t)} className="h-8 rounded-lg border-primary-300 px-3 text-xs font-bold text-primary hover:bg-primary-50">Download</Button>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
