import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Field({ label, error, htmlFor, children }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor} className="text-xs font-semibold text-foreground">{label}</Label>
      {children}
      {error && <p role="alert" className="text-xs font-medium text-destructive">{error}</p>}
    </div>
  );
}

export function Choice({ active, onClick, children, className }) {
  return (
    <Button variant="unstyled"
      type="button" aria-pressed={active} onClick={onClick}
      className={cn("rounded-lg border px-3 py-1.5 text-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", active ? "border-primary bg-secondary text-secondary-foreground" : "bg-card text-foreground/80 hover:border-primary/50", className)}
    >
      {children}
    </Button>
  );
}
