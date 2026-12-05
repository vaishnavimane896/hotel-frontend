import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";

/** 1 … 4 5 6 … 12 style page list. */
function pageList(page, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, page - 1, page, page + 1]);
  if (page <= 3) [2, 3, 4].forEach((n) => set.add(n));
  if (page >= total - 2) [total - 1, total - 2, total - 3].forEach((n) => set.add(n));
  const nums = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  return nums.flatMap((n, i) => (i && n - nums[i - 1] > 1 ? ["gap-" + n, n] : [n]));
}

/** Prev / numbered / Next pager. Hidden when everything fits on one page. */
export default function MenuPagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const go = (n) => {
    onChange(n);
    document.getElementById("menu-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <Pagination aria-label="Menu pages" className="mt-8">
      <PaginationContent className="gap-1.5">
        <PaginationItem><PaginationPrevious disabled={page === 1} onClick={() => go(page - 1)} /></PaginationItem>
        {pageList(page, totalPages).map((n) => (
          <PaginationItem key={n}>
            {typeof n === "string" ? <PaginationEllipsis /> : <PaginationLink isActive={n === page} aria-label={`Page ${n}`} onClick={() => go(n)}>{n}</PaginationLink>}
          </PaginationItem>
        ))}
        <PaginationItem><PaginationNext disabled={page === totalPages} onClick={() => go(page + 1)} /></PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
