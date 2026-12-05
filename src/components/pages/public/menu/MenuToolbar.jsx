import { LayoutGrid, List, SlidersHorizontal, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SelectField, SelectFieldOption } from "@/components/ui/select-field";

/** Result count, removable filter chips, sort and grid/list switch. */
export default function MenuToolbar({ f, title, onOpenFilters }) {
  return (
    <div className="mb-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-xl font-bold tracking-tight">{title}</h2>
          <p className="text-xs text-muted-foreground" aria-live="polite">{f.dishes.length} {f.dishes.length === 1 ? "dish" : "dishes"}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button type="button" variant="outline" onClick={onOpenFilters} className="h-9 gap-1.5 rounded-full lg:hidden">
            <SlidersHorizontal className="size-4" />Filters{f.activeFilters.length ? ` (${f.activeFilters.length})` : ""}
          </Button>
          <SelectField value={f.sort} onChange={(e) => f.setSort(e.target.value)} aria-label="Sort dishes" wrapperClassName="w-44" className="h-9 rounded-full bg-card text-sm">
            {f.sortOptions.map((o) => <SelectFieldOption key={o.value} value={o.value}>{o.label}</SelectFieldOption>)}
          </SelectField>
          <div className="hidden h-9 items-center rounded-full border bg-card p-0.5 sm:flex" role="group" aria-label="Layout">
            {[["grid", LayoutGrid, "Grid view"], ["list", List, "List view"]].map(([id, Icon, label]) => (
              <Button key={id} type="button" variant={f.view === id ? "secondary" : "ghost"} size="icon-sm" aria-pressed={f.view === id} aria-label={label} onClick={() => f.setView(id)} className="rounded-full"><Icon className="size-4" /></Button>
            ))}
          </div>
        </div>
      </div>
      {f.activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          {f.activeFilters.map((a) => (
            <Badge key={a.id} variant="secondary" className="h-7 gap-1 pl-3 pr-1.5">
              {a.label}
              <Button type="button" variant="ghost" size="icon-xs" onClick={a.clear} aria-label={`Remove filter ${a.label}`} className="size-4 rounded-full hover:bg-black/10 dark:hover:bg-black/10"><X className="size-3" /></Button>
            </Badge>
          ))}
          <Button type="button" variant="ghost" size="sm" onClick={f.clearAll} className="h-7 text-xs text-primary">Clear all</Button>
        </div>
      )}
    </div>
  );
}
