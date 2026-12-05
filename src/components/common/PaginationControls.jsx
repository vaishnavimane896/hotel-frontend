import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DesignSelect } from "./DesignForm";
import { cn } from "@/lib/utils";

/**
 * PaginationControls — prev / numbered pages / next + optional page-size select.
 * Built on shadcn Button + Select. `pageSize` is a string ("10" | "20" | "50").
 */
export default function PaginationControls({
  page,
  totalPages,
  onPageChange,
  pageSize,
  onPageSizeChange,
  pageSizeOptions = ["10", "20", "50"],
  showNumbers = true,
  className = "" }) {
  const pages = Array.from({ length: Math.max(totalPages, 1) }, (_, i) => i + 1);
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Button
        type="button"
        variant="outline"
        size="icon-lg"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="h-9 w-9 rounded-lg border-border bg-card text-muted-foreground hover:bg-primary-50"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {showNumbers ? (
        pages.map((n) => (
          <Button
            key={n}
            type="button"
            variant="outline"
            onClick={() => onPageChange(n)}
            className={cn(
              "h-9 min-w-9 rounded-lg px-3 text-sm font-bold transition-colors",
              n === page
                ? "border-transparent bg-primary text-white shadow-sm hover:bg-primary hover:text-white"
                : "border-border bg-card text-slate-600 hover:bg-primary-50",
            )}
          >
            {n}
          </Button>
        ))
      ) : (
        <span className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-primary px-3 text-sm font-bold text-white shadow-sm">
          {page}
        </span>
      )}

      <Button
        type="button"
        variant="outline"
        size="icon-lg"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="h-9 w-9 rounded-lg border-border bg-card text-muted-foreground hover:bg-primary-50"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      {onPageSizeChange && (
        <DesignSelect
          value={pageSize}
          onChange={onPageSizeChange}
          size="sm"
          className="ml-1 h-9 w-[110px] rounded-lg text-xs"
          options={pageSizeOptions.map((n) => ({ value: n, label: `${n} / page` }))}
        />
      )}
    </div>
  );
}
