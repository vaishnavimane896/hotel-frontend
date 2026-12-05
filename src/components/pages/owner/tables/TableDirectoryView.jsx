import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import DesignCard from "@/components/common/DesignCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Eye, Users } from "lucide-react";
import { STATUSES } from "./tablesConfig";
import StatusPill from "./StatusPill";

export default function TableDirectoryView({
  filteredTables,
  searchTerm,
  setSearchTerm,
  selectedStatusFilter,
  setSelectedStatusFilter,
  onViewTable,
}) {
  return (
    <DesignCard
      index
      art={null}
      padded={false}
      className="!rounded-3xl"
      title="Table directory"
      desc="Search, filter, and open any table's details."
      right={
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search tables..."
                className="h-9 rounded-xl border-border bg-card pl-8 text-xs shadow-xs focus-visible:ring-primary/30"
              />
            </div>
            <Select
              value={selectedStatusFilter}
              onValueChange={setSelectedStatusFilter}
            >
              <SelectTrigger className="h-9 w-full rounded-xl border-border bg-card text-xs shadow-xs sm:w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All statuses</SelectItem>
                {STATUSES.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
      }
    >
      <div className="border-t border-primary-100/70">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-primary-100/70 bg-slate-50/80 hover:bg-slate-50/80 dark:bg-slate-900/60">
              {["Table", "Area", "Capacity", "Status", "QR ordering"].map((h) => (
                <TableHead
                  key={h}
                  className="h-11 px-5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                >
                  {h}
                </TableHead>
              ))}
              <TableHead className="h-11 px-5 text-right text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Action
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTables.length ? (
              [...filteredTables]
                .sort((a, b) =>
                  String(a.number).localeCompare(String(b.number), undefined, { numeric: true }),
                )
                .map((table) => (
                <TableRow
                  key={table.id}
                  className="border-b border-slate-100 transition-colors hover:bg-primary-50/50 dark:border-slate-800"
                >
                  <TableCell className="px-5 py-3.5">
                    <span className="font-mono text-[13px] font-bold text-foreground dark:text-slate-100">
                      {table.number}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {table.name}
                    </span>
                  </TableCell>
                  <TableCell className="px-5 text-[13px] font-medium text-slate-700 dark:text-slate-300">
                    {table.section}
                  </TableCell>
                  <TableCell className="px-5 text-[13px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-slate-400" />
                      {table.capacity} seats
                    </span>
                  </TableCell>
                  <TableCell className="px-5">
                    <StatusPill status={table.status} />
                  </TableCell>
                  <TableCell className="px-5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-none ${
                        table.qrEnabled
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                          : "border-border bg-slate-50 text-muted-foreground dark:border-slate-700 dark:bg-slate-900"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          table.qrEnabled ? "bg-emerald-500" : "bg-slate-300"
                        }`}
                      />
                      {table.qrEnabled ? "Active" : "Off"}
                    </span>
                  </TableCell>
                  <TableCell className="px-5 text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 rounded-lg border-border bg-card text-xs font-semibold text-slate-700 hover:border-primary/50 hover:bg-primary-50 hover:text-primary"
                      onClick={() => onViewTable(table)}
                    >
                      <Eye className="mr-1 h-3.5 w-3.5" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-32 text-center text-sm text-muted-foreground"
                >
                  No tables match your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </DesignCard>
  );
}
