import {
  AlertTriangle,
  ChevronsRight,
  Copy,
  Eye,
  FilterX,
  Flame,
  MoreVertical,
  Timer,
  Wallet,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CANCELLABLE,
  NEXT_STATUS,
  delayMins,
  elapsedMins,
  fmtDuration,
  fmtTime,
  inr,
  isActive,
  isDelayed,
  isUnpaid,
  itemQty,
  locationLabel,
  nextActionLabel,
  orderBill,
  statusLabel,
} from "@/lib/orderUtils";
import {
  ChannelPill,
  STATUS_STYLE,
  StatusBadge,
  actionIconFor,
} from "@/components/pages/owner/orders/orderUi";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import PaginationControls from "@/components/common/PaginationControls";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function OrdersTable({
  allChecked,
  changeStatus,
  checked,
  clearFilters,
  copyId,
  currentPage,
  filteredOrders,
  from,
  now,
  openOrder,
  pageCount,
  pageSize,
  pagedOrders,
  setPage,
  setPageSize,
  someChecked,
  to,
  toggleAll,
  toggleOne,
}) {
  return (
    <>
      <div className="relative p-2 pt-0 sm:p-3 sm:pt-0">
        <Table>
          <TableHeader>
            <TableRow className="border-0 bg-primary-50/80 hover:bg-primary-50/80">
              <TableHead className="w-10 rounded-l-xl pl-4">
                <Checkbox aria-label="Select all on this page" checked={allChecked} indeterminate={someChecked} onCheckedChange={toggleAll} />
              </TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Order</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Channel</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Location</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Items</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Time</TableHead>
              <TableHead className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Amount</TableHead>
              <TableHead className="pl-10 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Status</TableHead>
              <TableHead className="w-16 rounded-r-xl pr-4 text-center text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="h-36 text-center text-xs text-muted-foreground">
                  <div className="flex flex-col items-center justify-center gap-1">
                    <FilterX className="mb-1 h-6 w-6 opacity-40" />
                    <p className="font-medium text-foreground">No orders match your filters</p>
                    <Button variant="ghost" type="button" onClick={clearFilters} className="h-auto border-0 font-semibold text-primary hover:underline">Reset filters</Button>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              pagedOrders.map((o) => {
                const active = isActive(o);
                const late = isDelayed(o, now);
                const next = NEXT_STATUS[o.status];
                const NextIcon = actionIconFor(o);
                const isChecked = checked.includes(o.id);
                const unpaid = isUnpaid(o);
                const st = STATUS_STYLE[o.status] || STATUS_STYLE.New;
                return (
                  <TableRow
                    key={o.id}
                    onClick={() => openOrder(o)}
                    data-state={isChecked ? "selected" : undefined}
                    className={`group cursor-pointer border-slate-100 transition-colors ${
                      isChecked ? "bg-primary-50/60" : late ? "bg-rose-50/40 hover:bg-rose-50/70" : "hover:bg-primary-50/40"
                    }`}
                  >
                    <TableCell className="relative pl-4" onClick={(e) => e.stopPropagation()}>
                      {/* status accent bar on the left edge of the row */}
                      <span className={`absolute inset-y-2 left-0 w-1 rounded-r-full ${late ? "bg-rose-500" : active ? st.bar : "bg-transparent"}`} />
                      <Checkbox aria-label={`Select ${o.id}`} checked={isChecked} onCheckedChange={() => toggleOne(o.id)} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                        {o.id}
                        {o.allergy && (
                          <span title={`Allergy: ${o.allergy}`} className="inline-flex items-center gap-0.5 rounded-full bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-600 ring-1 ring-inset ring-rose-200">
                            <AlertTriangle className="h-3 w-3" /> Allergy
                          </span>
                        )}
                      </div>
                      {o.source === "Online Menu" && (
                        <span className="mt-0.5 inline-flex items-center rounded-full bg-sky-50 px-1.5 py-0.5 text-[10px] font-bold text-sky-700 ring-1 ring-inset ring-sky-200">Website order</span>
                      )}
                      {o.guestName && <p className="mt-0.5 max-w-[150px] truncate text-[11px] text-slate-400">{o.guestName}</p>}
                    </TableCell>
                    <TableCell>
                      <ChannelPill type={o.type} muted={!active} />
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm font-semibold text-foreground">{locationLabel(o)}</TableCell>
                    <TableCell className="whitespace-nowrap text-sm text-slate-600">
                      {itemQty(o)} {itemQty(o) === 1 ? "item" : "items"}
                    </TableCell>
                    <TableCell className="whitespace-nowrap text-sm">
                      {late ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-xs font-bold text-rose-600">
                          <Flame className="h-3 w-3" /> +{delayMins(o, now)} min late
                        </span>
                      ) : active ? (
                        <span className="inline-flex items-center gap-1 text-slate-600">
                          <Timer className="h-3.5 w-3.5 text-slate-400" /> {fmtDuration(elapsedMins(o, now))}
                        </span>
                      ) : (
                        <span className="text-slate-400">{fmtTime(o.placedAt)}</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <p className="text-sm font-bold text-foreground">{inr(orderBill(o).total)}</p>
                      {o.status !== "Cancelled" && (
                        <p className={`mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold ${unpaid ? "text-amber-600" : "text-slate-400"}`}>
                          <Wallet className="h-3 w-3" /> {unpaid ? "Unpaid" : "Paid"}
                        </p>
                      )}
                    </TableCell>
                    <TableCell className="pl-10"><StatusBadge order={o} /></TableCell>
                    <TableCell className="pr-4 text-center" onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          aria-label={`Actions for ${o.id}`}
                          className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-muted-foreground outline-none transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary focus-visible:ring-2 focus-visible:ring-primary-400/60 data-[popup-open]:border-primary-200 data-[popup-open]:bg-primary-50 data-[popup-open]:text-primary"
                        >
                          <MoreVertical className="h-[18px] w-[18px]" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-60 rounded-xl p-1.5">
                          <div className="flex items-center justify-between px-2 py-1.5">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{o.id}</span>
                            <span className="text-[11px] font-semibold text-muted-foreground">{statusLabel(o.status, o.type)}</span>
                          </div>

                          {next && (
                            <DropdownMenuItem
                              className="mb-1 gap-2.5 rounded-lg bg-primary px-2.5 py-2 text-xs font-bold text-white focus:bg-primary-600 focus:text-white not-data-[variant=destructive]:focus:**:text-white"
                              onClick={() => changeStatus(o.id, next)}
                            >
                              <NextIcon className="h-4 w-4" />
                              <span className="flex-1">{nextActionLabel(o)}</span>
                              <ChevronsRight className="h-3.5 w-3.5 opacity-80" />
                            </DropdownMenuItem>
                          )}

                          <DropdownMenuItem className="gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium" onClick={() => openOrder(o)}>
                            <Eye className="h-4 w-4 text-muted-foreground" /> View order details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium" onClick={() => copyId(o.id)}>
                            <Copy className="h-4 w-4 text-muted-foreground" /> Copy order ID
                          </DropdownMenuItem>

                          {CANCELLABLE.includes(o.status) && (
                            <>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                variant="destructive"
                                className="gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium"
                                onClick={() => openOrder(o, true)}
                              >
                                <XCircle className="h-4 w-4" /> Cancel order
                              </DropdownMenuItem>
                            </>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-3 pb-1 pt-4">
          <p className="text-xs text-muted-foreground">Showing {from} to {to} of {filteredOrders.length} orders</p>
          <PaginationControls page={currentPage} totalPages={pageCount} onPageChange={setPage} showNumbers={false} pageSize={pageSize} onPageSizeChange={setPageSize} />
        </div>
      </div>
    </>
  );
}
