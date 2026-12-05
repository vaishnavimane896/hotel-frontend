import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/**
 * Centered modal used by every customer panel (cart, saved dishes, orders, bookings, filters).
 * Header stays on top, the body scrolls, the page behind is dimmed. Children = <PanelHeader/> + body.
 */
export function PanelDialog({ open, onOpenChange, className, children }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn("flex max-h-[88vh] w-full max-w-[calc(100%-1.5rem)] flex-col gap-0 overflow-hidden rounded-3xl p-0 shadow-2xl shadow-black/15 sm:max-w-lg", className)}>
        {children}
      </DialogContent>
    </Dialog>
  );
}

/**
 * Icon + title + one-line help, then a divider.
 * variant="slim": one compact row (soft icon chip + title); the help text stays for screen readers.
 */
export function PanelHeader({ icon: Icon, title, description, children, variant = "plain" }) {
  if (variant === "slim") {
    return (
      <DialogHeader className="shrink-0 gap-0 border-b bg-card px-4 py-3 pr-12">
        <DialogTitle className="flex items-center gap-2.5 text-[15px] font-semibold leading-tight">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-accent text-primary"><Icon className="size-4" /></span>
          {title}
        </DialogTitle>
        {description && <DialogDescription className="sr-only">{description}</DialogDescription>}
        {children}
      </DialogHeader>
    );
  }
  return (
    <DialogHeader className="shrink-0 gap-1 border-b bg-card px-5 py-4 pr-14">
      <DialogTitle className="flex items-center gap-2.5 text-lg font-bold leading-tight">
        <span className="flex size-8 items-center justify-center rounded-lg bg-secondary text-primary"><Icon className="size-4" /></span>
        {title}
      </DialogTitle>
      {description && <DialogDescription className="text-xs">{description}</DialogDescription>}
      {children}
    </DialogHeader>
  );
}

export function PanelEmpty({ icon: Icon, title, description, children }) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-primary"><Icon className="size-6" /></span>
      <h3 className="text-base font-bold text-foreground">{title}</h3>
      <p className="max-w-xs text-sm text-muted-foreground">{description}</p>
      {children && <div className="mt-2 flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  );
}

/** − 2 + stepper. Calling onChange(0) means "remove". */
export function QtyStepper({ value, onChange, label, max = 30, className }) {
  return (
    <div className={cn("inline-flex h-8 items-center rounded-full border bg-card", className)}>
      <Button type="button" variant="ghost" size="icon-sm" aria-label={`Decrease ${label}`} onClick={() => onChange(value - 1)} className="rounded-full"><Minus className="size-3.5" /></Button>
      <span className="min-w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">{value}</span>
      <Button type="button" variant="ghost" size="icon-sm" aria-label={`Increase ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)} className="rounded-full"><Plus className="size-3.5" /></Button>
    </div>
  );
}

/** Pill tabs with a count: [Active 2] [Past 16]. The active one is filled orange. */
export function PanelTabs({ value, onChange, tabs }) {
  return (
    <div role="tablist" className="flex shrink-0 gap-1.5 bg-background px-3 pb-0.5 pt-2.5">
      {tabs.map((t) => {
        const on = value === t.value;
        return (
          <Button variant="unstyled"
            key={t.value} type="button" role="tab" aria-selected={on} onClick={() => onChange(t.value)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
              on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {t.label}<span className="ml-1.5 tabular-nums opacity-80">{t.count}</span>
          </Button>
        );
      })}
    </div>
  );
}

/** Rounded white card used for one order / one booking. */
export function PanelCard({ className, children }) {
  return <li className={cn("rounded-[14px] border bg-card px-3 py-2.5 shadow-[0_1px_2px_rgba(120,60,10,0.06)]", className)}>{children}</li>;
}

/** Status as a soft pill. Pass the colours as bg-* / text-* classes in `tone`. */
export function PanelPill({ label, tone }) {
  return <span className={cn("inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap", tone)}>{label}</span>;
}

/** Dashed rule with the card's footer (price / actions) underneath. */
export function CardFooter({ className, children }) {
  return <div className={cn("mt-2.5 flex items-center justify-between gap-2 border-t border-dashed pt-2.5", className)}>{children}</div>;
}

/** Small rounded button for card actions (Call, Cancel, Calendar, Order again). */
export const CHIP_ACTION = "h-7 gap-1 rounded-full bg-card px-2.5 text-[11px] font-medium";
export const CHIP_DANGER = "border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive";

/** "1–4 of 18   ‹ ›". Renders nothing when everything fits on one page. */
export function PanelPagination({ page, totalPages, onPageChange, totalItems, pageSize }) {
  if (totalPages <= 1) return null;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, totalItems);
  return (
    <nav aria-label="Pagination" className="flex shrink-0 items-center justify-between gap-3 border-t bg-background px-4 py-2.5">
      <p className="text-[11px] tabular-nums text-muted-foreground">{from}–{to} of {totalItems}</p>
      <div className="flex items-center gap-1.5">
        <Button type="button" variant="outline" size="icon-sm" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className="size-7 rounded-full bg-card"><ChevronLeft className="size-4" /></Button>
        <span className="min-w-10 text-center text-[11px] tabular-nums text-muted-foreground">{page} / {totalPages}</span>
        <Button type="button" variant="outline" size="icon-sm" aria-label="Next page" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} className="size-7 rounded-full bg-card"><ChevronRight className="size-4" /></Button>
      </div>
    </nav>
  );
}
