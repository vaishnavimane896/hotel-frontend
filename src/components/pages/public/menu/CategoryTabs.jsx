import PageContainer from "@/components/common/PageContainer";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/** Sticky, swipeable category chips. Counts follow the owner's menu. */
export default function CategoryTabs({ categories, counts, value, onChange }) {
  const tabs = [{ id: "all", label: "All" }, ...categories];
  return (
    <div className="sticky top-16 z-30 border-b bg-background/90 backdrop-blur-lg">
      <PageContainer>
        <div role="tablist" aria-label="Menu categories" className="-mx-1 flex gap-2 overflow-x-auto px-1 py-3">
          {tabs.map((c) => {
            const active = value === c.id;
            return (
              <Button variant="unstyled"
                key={c.id} type="button" role="tab" aria-selected={active} onClick={() => onChange(c.id)}
                className={cn("flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50", active ? "border-primary bg-primary text-primary-foreground" : "bg-card text-foreground/80 hover:border-primary/50 hover:text-foreground")}
              >
                {c.label}
                <span className={cn("text-xs tabular-nums", active ? "text-primary-foreground/80" : "text-muted-foreground")}>{counts[c.id] ?? 0}</span>
              </Button>
            );
          })}
        </div>
      </PageContainer>
    </div>
  );
}
