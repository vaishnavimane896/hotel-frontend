import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/** Compact − 2 + control used on dish cards, the dish dialog and the cart. */
export default function QtyStepper({ qty, onInc, onDec, size = "md", className, label = "item" }) {
  const sm = size === "sm";
  const btn = cn(
    "grid place-items-center rounded-full p-0 text-primary transition-colors hover:bg-primary-100 hover:text-primary active:scale-95 focus-visible:ring-2 focus-visible:ring-ring",
    sm ? "size-6" : "size-8",
  );
  return (
    <div className={cn("inline-flex items-center rounded-full border border-primary-200 bg-primary-50/60 p-0.5", className)}>
      <Button type="button" variant="ghost" aria-label={`Decrease ${label}`} onClick={onDec} className={btn}><Minus className={sm ? "size-3" : "size-4"} /></Button>
      <span className={cn("text-center font-bold tabular-nums text-foreground", sm ? "min-w-6 text-xs" : "min-w-8 text-sm")} aria-live="polite">{qty}</span>
      <Button type="button" variant="ghost" aria-label={`Increase ${label}`} onClick={onInc} className={btn}><Plus className={sm ? "size-3" : "size-4"} /></Button>
    </div>
  );
}
