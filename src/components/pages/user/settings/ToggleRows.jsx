import { Bell, Box, CalendarCheck, CreditCard, MapPin, Settings, Sparkles, Tag } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const ICONS = { box: Box, card: CreditCard, tag: Tag, calendar: CalendarCheck, cog: Settings, sparkle: Sparkles, pin: MapPin, bell: Bell };

/** A list of label + hint + Switch rows. Used by Notifications and Privacy. */
export default function ToggleRows({ items, values, onChange, compact = false }) {
  return (
    <ul className="divide-y divide-slate-100">
      {items.map((it) => {
        const Icon = ICONS[it.icon];
        const labelId = `toggle-${it.id}`;
        return (
          <li key={it.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-50 text-primary"><Icon className="size-[18px]" /></span>
            <div className={compact ? "min-w-0 flex-1" : "min-w-0 flex-1 sm:flex sm:items-center sm:gap-6"}>
              <p id={labelId} className={compact ? "text-[13px] font-semibold text-foreground" : "text-[13px] font-semibold text-foreground sm:w-44 sm:shrink-0"}>{it.label}</p>
              <p className="text-xs text-muted-foreground">{it.hint}</p>
            </div>
            <Switch checked={!!values[it.id]} onCheckedChange={(v) => onChange(it.id, v)} aria-labelledby={labelId} />
          </li>
        );
      })}
    </ul>
  );
}
