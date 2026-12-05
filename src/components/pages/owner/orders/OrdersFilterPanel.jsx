import {
  ArrowDownUp,
  Check,
  FilterX,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Chip from "@/components/pages/owner/orders/OrdersChip";
import DesignCard from "@/components/common/DesignCard";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { ORDER_TYPES } from "@/lib/orderUtils";
import { SORTS, STATUS_DOT, STATUS_FILTERS } from "@/components/pages/owner/orders/ordersConfig";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TYPE_META } from "@/components/pages/owner/orders/orderUi";

export default function OrdersFilterPanel({
  allergyOnly,
  clearFilters,
  extraFilters,
  hasActiveFilters,
  lateOnly,
  searchTerm,
  selectedStatus,
  selectedType,
  setAllergyOnly,
  setLateOnly,
  setSearchTerm,
  setSelectedStatus,
  setSelectedType,
  setSortOrder,
  setUnpaidOnly,
  sortOrder,
  statusCounts,
  typeCounts,
  unpaidOnly,
}) {
  return (
    <>
      <DesignCard plain padded={false} className="p-3 sm:p-4">
        <div className="space-y-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search order, room, table, guest or dish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-11 rounded-xl border-border bg-slate-50/60 pl-11 text-sm shadow-none"
              />
            </div>
            <div className="flex items-center gap-2.5">
              <Select value={sortOrder} onValueChange={setSortOrder}>
                <SelectTrigger className="h-11 w-full min-w-[170px] rounded-xl border-border bg-card px-4 text-sm font-medium shadow-none sm:w-auto">
                  <div className="flex items-center gap-2.5 truncate">
                    <ArrowDownUp className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <SelectValue placeholder="Newest first">{(v) => SORTS[v] || SORTS.newest}</SelectValue>
                  </div>
                </SelectTrigger>
                <SelectContent className="fixed">
                  {Object.entries(SORTS).map(([id, label]) => (
                    <SelectItem key={id} value={id} className="text-sm">{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label="More filters"
                  className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-slate-600 outline-none transition hover:border-primary-300 hover:text-primary"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  {extraFilters > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-white">{extraFilters}</span>
                  )}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  {[
                    { label: "Running late", on: lateOnly, set: setLateOnly },
                    { label: "Has allergy alert", on: allergyOnly, set: setAllergyOnly },
                    { label: "Payment pending", on: unpaidOnly, set: setUnpaidOnly },
                  ].map((f) => (
                    <DropdownMenuItem key={f.label} className="justify-between text-xs" onClick={() => f.set((v) => !v)}>
                      {f.label}
                      {f.on && <Check className="h-3.5 w-3.5 text-primary" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="h-11 gap-1 px-3 text-xs text-muted-foreground hover:text-foreground">
                  <FilterX className="h-3.5 w-3.5" /> Reset
                </Button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Channel</span>
              <Chip active={selectedType === "ALL"} onClick={() => setSelectedType("ALL")} count={typeCounts.ALL}>All</Chip>
              {ORDER_TYPES.map((t) => {
                const Icon = TYPE_META[t].icon;
                return (
                  <Chip key={t} active={selectedType === t} onClick={() => setSelectedType(t)} count={typeCounts[t]}>
                    <Icon className="h-3.5 w-3.5" /> {t}
                  </Chip>
                );
              })}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Status</span>
              {STATUS_FILTERS.map((s) => (
                <Chip key={s.id} active={selectedStatus === s.id} onClick={() => setSelectedStatus(s.id)} count={statusCounts[s.id]} dot={STATUS_DOT[s.id]}>
                  {s.label}
                </Chip>
              ))}
            </div>
          </div>
        </div>
      </DesignCard>
    </>
  );
}
