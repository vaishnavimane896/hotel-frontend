import { Button } from "@/components/ui/button";
import { statusConfig } from "./tablesConfig";

export default function FloorLegend({
  tables,
  selectedStatusFilter,
  setSelectedStatusFilter,
  floorInteractionMode,
}) {
  return (
    <div className="sticky bottom-0 z-30 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/90 bg-white/95 px-5 py-3.5 shadow-md backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
      <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs font-medium">
        <span className="font-bold uppercase tracking-wider text-foreground dark:text-slate-200">
          LEGEND
        </span>
        {Object.keys(statusConfig).map((status) => {
          const count = tables.filter((t) => t.status === status).length;
          const isSelected = selectedStatusFilter === status;
          return (
            <Button
              key={status}
              type="button"
              variant="ghost"
              size="sm"
              onClick={() =>
                setSelectedStatusFilter((prev) =>
                  prev === status ? "ALL" : status,
                )
              }
              title={`Click to filter floor by ${status}`}
              className={`h-7 gap-2 rounded-lg px-2.5 text-xs transition-all ${
                isSelected
                  ? "bg-slate-900 text-white font-bold shadow-xs hover:bg-slate-900 hover:text-white dark:bg-slate-100 dark:text-slate-900"
                  : "hover:bg-primary-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              <span
                className={`h-2.5 w-2.5 shrink-0 rounded-full shadow-xs ${statusConfig[status].dot}`}
              />
              <span>
                {status}{" "}
                <span className="opacity-75 font-mono text-[10px]">
                  ({count})
                </span>
              </span>
            </Button>
          );
        })}
      </div>
      <p className="text-[11px] font-medium text-muted-foreground">
        {floorInteractionMode === "service"
          ? "Service mode: select a table for quick actions"
          : "Layout mode: drag tables or click status badge to change color"}
      </p>
    </div>
  );
}
