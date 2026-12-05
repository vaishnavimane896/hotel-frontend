import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { inr } from "@/lib/orderUtils";

const group = "text-xs font-semibold uppercase tracking-wider text-muted-foreground";

/** Filter panel: sticky sidebar on desktop, a sheet on phones. Only offers filters the menu can actually satisfy. */
export default function MenuFilters({ f }) {
  return (
    <div className="space-y-6 rounded-2xl border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold">Filters</h2>
        <Button type="button" variant="ghost" size="sm" onClick={f.clearAll} disabled={!f.activeFilters.length} className="h-7 px-2 text-xs text-primary">Clear all</Button>
      </div>

      {f.dietOptions.length > 0 && (
        <fieldset className="space-y-2.5">
          <legend className={`${group} mb-2.5`}>Dietary</legend>
          {f.dietOptions.map((o) => (
            <Label key={o.id} className="cursor-pointer gap-2.5 text-sm font-medium">
              <Checkbox checked={f.diet.includes(o.id)} onCheckedChange={() => f.toggleDiet(o.id)} />
              {o.label}
            </Label>
          ))}
        </fieldset>
      )}

      {f.bounds[1] > f.bounds[0] && (
        <div>
          <h3 className={`${group} mb-3`}>Price</h3>
          <Slider value={f.price} onValueChange={f.setPrice} min={f.bounds[0]} max={f.bounds[1]} step={10} aria-label="Price range" className="px-1" />
          <div className="mt-2.5 flex justify-between text-xs font-semibold tabular-nums text-muted-foreground">
            <span>{inr(f.price[0])}</span><span>{inr(f.price[1])}</span>
          </div>
        </div>
      )}

      <div className="space-y-3.5">
        <h3 className={group}>Show</h3>
        <Label className="cursor-pointer justify-between gap-3 text-sm font-medium">
          Popular &amp; chef&apos;s picks
          <Switch checked={f.onlyStars} onCheckedChange={f.setOnlyStars} aria-label="Popular and chef's picks only" />
        </Label>
        <Label className="cursor-pointer justify-between gap-3 text-sm font-medium">
          Hide sold-out dishes
          <Switch checked={f.onlyAvailable} onCheckedChange={f.setOnlyAvailable} aria-label="Hide sold-out dishes" />
        </Label>
      </div>
    </div>
  );
}
