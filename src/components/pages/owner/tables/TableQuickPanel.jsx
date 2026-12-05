import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { MousePointer2, Pencil, Trash2 } from "lucide-react";
import { statusConfig, STATUSES } from "./tablesConfig";
import StatusPill from "./StatusPill";

export default function TableQuickPanel({
  table,
  onStatusChange,
  onSelect,
  onEdit,
  onClose,
  onRemove,
}) {
  if (!table) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
          <MousePointer2 className="h-5 w-5" />
        </div>
        <p className="text-xs font-semibold text-muted-foreground dark:text-slate-400">
          No table selected
        </p>
        <p className="text-[11px] leading-relaxed text-muted-foreground">
          Tap any table on the floor to see its details and update its status
          here.
        </p>
      </div>
    );
  }
  return (
    <motion.div
      key={table.id}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 12 }}
      transition={{ duration: 0.18 }}
      className="flex h-full flex-col p-4"
    >
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-bold">
            {table.number} · {table.name}
          </p>
          <p className="text-[11px] text-muted-foreground">
            {table.section} · {table.capacity} seats
          </p>
        </div>
        <Button
          size="sm"
          variant="ghost"
          className="h-7 w-7 shrink-0 rounded-lg p-0 text-muted-foreground"
          onClick={onClose}
        >
          ✕
        </Button>
      </div>
      <StatusPill status={table.status} />
      {table.status === "Occupied" && (
        <div className="mb-3 mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-slate-50 p-2 dark:bg-slate-800">
            <p className="text-[9px] uppercase text-muted-foreground">Guests</p>
            <p className="mt-0.5 font-semibold">
              {table.guestsCount || table.capacity}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-2 dark:bg-slate-800">
            <p className="text-[9px] uppercase text-muted-foreground">Bill</p>
            <p className="mt-0.5 font-semibold">{table.activeBill || "—"}</p>
          </div>
        </div>
      )}
      <p className="mb-2 mt-4 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        Update status
      </p>
      <div className="grid grid-cols-2 gap-1.5">
        {STATUSES.map((status) => (
          <Button
            key={status}
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onStatusChange(table.id, status)}
            className={`h-auto justify-start rounded-lg border px-2 py-1.5 text-[10px] font-semibold transition hover:scale-[1.02] ${
              table.status === status
                ? `${statusConfig[status].soft} !bg-opacity-100`
                : "border-border !bg-card text-slate-600 dark:border-slate-700 dark:!bg-slate-900 dark:text-slate-300"
            }`}
          >
            <span className={`mr-1 h-1.5 w-1.5 rounded-full ${statusConfig[status].dot}`} />
            {status}
          </Button>
        ))}
      </div>
      <div className="mt-auto flex gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
        <Button
          size="sm"
          variant="outline"
          className="h-8 flex-1 rounded-lg text-[10px]"
          onClick={() => onSelect(table)}
        >
          View details
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="h-8 w-8 rounded-lg p-0"
          onClick={() => onEdit(table)}
        >
          <Pencil className="h-3.5 w-3.5" />
        </Button>
        {onRemove && (
          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 rounded-lg p-0 text-rose-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30"
            onClick={() => {
              if (window.confirm(`Remove table ${table.number} from the floor plan?`)) {
                onRemove(table.id);
                onClose();
              }
            }}
            title="Remove table"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>
    </motion.div>
  );
}
