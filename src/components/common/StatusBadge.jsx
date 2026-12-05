import { Badge } from "@/components/ui/badge";

const STATUS_PRESETS = {
  active: { variant: "outline", className: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800" },
  completed: { variant: "outline", className: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800" },
  paid: { variant: "outline", className: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800" },
  available: { variant: "outline", className: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800" },
  
  pending: { variant: "outline", className: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800" },
  preparing: { variant: "outline", className: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800" },
  occupied: { variant: "outline", className: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800" },
  warning: { variant: "outline", className: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800" },
  
  inactive: { variant: "outline", className: "bg-slate-100 text-slate-600 border-border dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700" },
  cancelled: { variant: "outline", className: "bg-slate-100 text-slate-600 border-border dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700" },
  closed: { variant: "outline", className: "bg-slate-100 text-slate-600 border-border dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700" },

  destructive: { variant: "destructive", className: "" },
  out_of_stock: { variant: "outline", className: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-800" },
  urgent: { variant: "outline", className: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-800" } };

export function StatusBadge({ status, label, className = "", ...props }) {
  const normalizedStatus = (status || "").toLowerCase().replace(/[\s-]/g, "_");
  const preset = STATUS_PRESETS[normalizedStatus] || {
    variant: "secondary",
    className: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" };

  const displayText = label || status || "Unknown";

  return (
    <Badge
      variant={preset.variant}
      className={`font-medium capitalize text-xs shadow-none ${preset.className} ${className}`}
      {...props}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-75 mr-1.5 inline-block" />
      {displayText}
    </Badge>
  );
}

export default StatusBadge;
