import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, MoreHorizontal, ReceiptText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import { TXN_FILTERS, fmtDateTime } from "@/data/user/userPaymentsData";
import useTransactions from "@/hooks/user/useTransactions";
import { inr } from "@/lib/userData";
import { useUserStore } from "@/context/user/userDashboardStore";
import { useAccountStore } from "@/context/user/userAccountStore";
import { downloadInvoice } from "@/lib/invoice";
import { cn } from "@/lib/utils";

const STATUS_CLS = {
  Paid: "bg-emerald-100 text-emerald-700",
  Refunded: "bg-slate-100 text-slate-600",
};

export function StatusPill({ status }) {
  return <span className={cn("inline-flex rounded-full px-3 py-1 text-xs font-bold", STATUS_CLS[status] ?? STATUS_CLS.Refunded)}>{status}</span>;
}

export function handleInvoice(txn) {
  downloadInvoice(txn, useAccountStore.getState().profile.fullName);
  useUserStore.getState().showToast(`Invoice #${txn.id} downloaded`);
}

/** Filterable transaction table. Each row can download its invoice. */
export default function TransactionHistory() {
  const [filter, setFilter] = useState("all");
  const { transactions } = useTransactions();
  const rows = useMemo(() => (filter === "all" ? transactions : transactions.filter((t) => t.status === filter)), [filter, transactions]);

  return (
    <SectionCard
      title="Transaction History"
      description="View all your payment transactions and invoices."
      action={
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger aria-label="Filter transactions" className="h-10 w-[172px] rounded-xl border-border bg-card text-[13px] font-medium">
            <SelectValue>{(v) => TXN_FILTERS.find((f) => f.value === v)?.label}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {TXN_FILTERS.map((f) => <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>)}
          </SelectContent>
        </Select>
      }
    >
      <div className="overflow-x-auto rounded-xl border border-slate-200/70">
        <Table className="min-w-[640px]">
          <TableHeader>
            <TableRow className="bg-slate-50/80 hover:bg-slate-50/80">
              {["Order ID", "Date & Time", "Items", "Amount", "Status", "Invoice"].map((h) => (
                <TableHead key={h} className="h-10 text-xs font-semibold text-muted-foreground">{h}</TableHead>
              ))}
              <TableHead className="w-10"><span className="sr-only">More</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <AnimatePresence initial={false} mode="popLayout">
              {rows.map((t, i) => {
                const { date, time } = fmtDateTime(t.at);
                return (
                  <motion.tr
                    key={t.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: i * 0.04 } }}
                    exit={{ opacity: 0 }}
                    className="border-b border-slate-100 transition-colors last:border-0 hover:bg-primary-50/40"
                  >
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        {t.image ? <img src={t.image} alt={t.item} loading="lazy" width="40" height="40" className="size-10 rounded-lg bg-slate-100 object-cover" /> : <span className="grid size-10 place-items-center rounded-lg bg-primary-50 text-primary" aria-hidden="true"><ReceiptText className="size-5" /></span>}
                        <span className="text-[13px] font-semibold text-foreground">#{t.id}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-[13px] text-slate-600">{date}<span className="block text-xs text-slate-400">{time}</span></TableCell>
                    <TableCell className="text-[13px] font-medium text-foreground">{t.item}<span className="block text-xs font-normal text-slate-400">+ {t.more} {t.more === 1 ? "item" : "items"}</span></TableCell>
                    <TableCell className="text-[13px] font-bold text-foreground tabular-nums">{inr(t.amount)}</TableCell>
                    <TableCell><StatusPill status={t.status} /></TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => handleInvoice(t)} aria-label={`Download invoice ${t.id}`} className="rounded-lg bg-primary-50 text-primary hover:bg-primary-100"><ReceiptText className="size-4" /></Button>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label={`More for ${t.id}`} className="rounded-full text-muted-foreground" />}><MoreHorizontal className="size-4" /></DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-44 rounded-xl p-1.5">
                          <DropdownMenuItem onClick={() => handleInvoice(t)} className="rounded-lg"><Download className="size-4" />Download invoice</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </TableBody>
        </Table>
        {!rows.length ? <p className="py-10 text-center text-sm text-muted-foreground">{filter === "all" ? "No transactions yet. Completed orders appear here." : `No ${filter.toLowerCase()} transactions yet.`}</p> : null}
      </div>
    </SectionCard>
  );
}
