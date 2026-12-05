import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { pageList } from "@/components/pages/owner/bookings/bookingsUtils";

export default function BookingsPager({ page, pageCount, total, from, to, onPage }) {
  return (
    <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-sm sm:flex-row">
      <p className="text-xs font-medium text-muted-foreground">Showing <b className="text-foreground">{from}–{to}</b> of <b className="text-foreground">{total}</b> bookings</p>
      <Pagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem><PaginationPrevious disabled={page <= 1} onClick={() => onPage(page - 1)} /></PaginationItem>
          {pageList(page, pageCount).map((n) => (
            <PaginationItem key={n}>
              {typeof n === "string" ? <PaginationEllipsis /> : <PaginationLink isActive={n === page} aria-label={`Page ${n}`} onClick={() => onPage(n)}>{n}</PaginationLink>}
            </PaginationItem>
          ))}
          <PaginationItem><PaginationNext disabled={page >= pageCount} onClick={() => onPage(page + 1)} /></PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
