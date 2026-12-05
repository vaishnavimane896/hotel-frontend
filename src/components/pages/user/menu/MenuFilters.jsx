import { ArrowUpDown, Check, ChevronDown, LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import VegMark from "@/components/common/VegMark";
import { DIET_TYPES } from "@/hooks/user/useMenuFilters";
import { inr } from "@/lib/userData";
import { cn } from "@/lib/utils";

function DietMark({ id }) {
  if (id === "veg") return <VegMark veg className="size-3.5" />;
  if (id === "nonveg") return <VegMark veg={false} className="size-3.5" />;
  if (id === "vegan") return <span aria-hidden="true" className="text-[13px] leading-none">🌱</span>;
  return null;
}

/** One compact bar above the dishes: search, Veg / Non-Veg / Vegan, price, sort and grid/list switch. */
export default function MenuFilters({ f, view, onView }) {
  const sortOptions = [{ id: "popular", label: "Popular" }, { id: "rating", label: "Top rated" }, { id: "price-asc", label: "Price: low to high" }, { id: "price-desc", label: "Price: high to low" }];
  const sortLabel = sortOptions.find((o) => o.id === f.sort)?.label;
  const priceChanged = f.price[0] !== 0 || f.price[1] !== f.priceMax;
  const dirty = f.query.trim() !== "" || f.diet !== "all" || priceChanged || f.sort !== "popular";

  return (
    <div role="region" aria-label="Menu filters" className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-slate-200/70 bg-card p-2.5">
      <div className="relative min-w-[180px] flex-1 basis-56">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
        <Input value={f.query} onChange={(e) => f.setQuery(e.target.value)} placeholder="Search for dishes…" aria-label="Search for dishes" className="h-10 rounded-xl border-border pl-9 pr-8 text-[13px] shadow-none" />
        {f.query ? (
          <Button variant="unstyled" type="button" onClick={() => f.setQuery("")} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100">
            <X className="size-3.5" />
          </Button>
        ) : null}
      </div>

      <div role="group" aria-label="Diet" className="flex max-w-full gap-1 overflow-x-auto rounded-xl bg-slate-100/70 p-1">
        {DIET_TYPES.map((t) => {
          const active = f.diet === t.id;
          return (
            <Button variant="unstyled" key={t.id} type="button" aria-pressed={active} onClick={() => f.setDiet(t.id)}
              className={cn("inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", active ? "bg-primary text-white shadow-sm" : "text-slate-600 hover:bg-card")}>
              <DietMark id={t.id} />{t.label}
              <span className={cn("text-[11px] font-medium tabular-nums", active ? "text-white/80" : "text-slate-400")}>{f.dietCounts[t.id] || 0}</span>
            </Button>
          );
        })}
      </div>

      <Popover>
        <PopoverTrigger render={<Button variant="outline" className={cn("h-10 gap-2 rounded-xl border-border bg-card px-3.5 text-[13px] font-semibold text-slate-700 hover:bg-slate-50", priceChanged && "border-primary text-primary")} />}>
          <SlidersHorizontal className="size-4" />Price{priceChanged ? `: ${inr(f.price[0])} – ${inr(f.price[1])}` : ""}<ChevronDown className="size-4 text-muted-foreground" />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-72 gap-3 rounded-2xl p-4">
          <h3 className="text-[14px] font-bold text-foreground">Price range</h3>
          <div className="px-1.5 pt-1 [&_[data-slot=slider-thumb]]:size-4 [&_[data-slot=slider-thumb]]:border-2 [&_[data-slot=slider-thumb]]:border-primary">
            <Slider value={f.price} min={0} max={f.priceMax} step={10} onValueChange={(v) => f.setPrice(v)} aria-label="Price range" />
          </div>
          <div className="flex justify-between text-[13px] font-semibold tabular-nums text-slate-600"><span>{inr(f.price[0])}</span><span>{inr(f.price[1])}</span></div>
        </PopoverContent>
      </Popover>

      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" className="h-10 gap-2 rounded-xl border-border bg-card px-3.5 text-[13px] font-medium text-slate-600 hover:bg-slate-50" />}>
          <ArrowUpDown className="size-4 text-muted-foreground" /><b className="font-semibold text-foreground">{sortLabel}</b>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52 rounded-xl p-1.5 shadow-xl">
          {sortOptions.map((o) => (
            <DropdownMenuItem key={o.id} onClick={() => f.setSort(o.id)} className="justify-between rounded-lg p-2.5 text-[13px] font-medium">
              {o.label}{f.sort === o.id ? <Check className="size-4 text-primary" /> : null}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <div role="group" aria-label="View" className="flex gap-1 rounded-xl bg-slate-100/70 p-1">
        {[["grid", LayoutGrid, "Grid view"], ["list", List, "List view"]].map(([id, Icon, label]) => (
          <Button variant="unstyled" key={id} type="button" aria-pressed={view === id} aria-label={label} title={label} onClick={() => onView(id)}
            className={cn("grid size-8 place-items-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", view === id ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:bg-card")}>
            <Icon className="size-4" />
          </Button>
        ))}
      </div>

      {dirty ? (
        <Button variant="unstyled" type="button" onClick={f.reset} className="h-10 rounded-xl px-2 text-[13px] font-bold text-primary hover:underline">Clear</Button>
      ) : null}
    </div>
  );
}
