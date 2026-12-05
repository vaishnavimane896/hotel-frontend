import { cn } from "@/lib/utils";
import { statusTone } from "@/lib/bookingUtils";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function StatusPill({ status, className }) {
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold ring-1", statusTone(status), className)}>{status}</span>;
}

export function Field({ label, error, hint, htmlFor, children }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor} className="text-xs font-bold text-slate-700">{label}</Label>
      {children}
      {hint && !error && <p className="text-[11px] text-muted-foreground">{hint}</p>}
      {error && <p role="alert" className="text-[11px] font-semibold text-rose-600">{error}</p>}
    </div>
  );
}

export function Chip({ active, disabled, onClick, children, className }) {
  return (
    <Button variant="unstyled"
      type="button" aria-pressed={active} disabled={disabled} onClick={onClick}
      className={cn(
        "rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300",
        active ? "border-primary bg-primary-50 text-[#1a40e6]" : "border-border bg-card text-slate-700 hover:border-primary-300",
        disabled && "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 hover:border-slate-100",
        className,
      )}
    >
      {children}
    </Button>
  );
}
