import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const pad = (n) => String(n).padStart(2, "0");
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
/** "2026-12-03" -> local Date (no timezone shift). */
const fromISO = (s) => {
  if (!s) return undefined;
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const startOfDay = (s) => fromISO(s);

/**
 * shadcn date picker (Popover + Calendar). Works with "YYYY-MM-DD" strings, same as <input type="date">.
 * onChange receives the ISO string (or "" when cleared).
 */
function DatePicker({ value, onChange, min, max, placeholder = "Select date", id, className, disabled, "aria-label": ariaLabel }) {
  const [open, setOpen] = useState(false);
  const selected = fromISO(value);
  const label = selected
    ? selected.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" })
    : null;

  const disabledDays = [
    ...(min ? [{ before: startOfDay(min) }] : []),
    ...(max ? [{ after: startOfDay(max) }] : []),
  ];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            id={id}
            type="button"
            variant="outline"
            disabled={disabled}
            aria-label={ariaLabel}
            className={cn("h-10 w-full justify-between gap-2 rounded-lg bg-card px-3 text-sm font-normal", !label && "text-muted-foreground", className)}
          />
        }
      >
        <span className="truncate">{label || placeholder}</span>
        <CalendarDays className="size-4 shrink-0 text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} className="w-auto gap-0 rounded-2xl border-slate-200/80 p-0 shadow-xl shadow-slate-900/10">
        <Calendar
          mode="single"
          selected={selected}
          defaultMonth={selected || (min ? startOfDay(min) : undefined)}
          onSelect={(d) => {
            if (!d) return;
            onChange?.(toISO(d));
            setOpen(false);
          }}
          disabled={disabledDays.length ? disabledDays : undefined}
          startMonth={min ? startOfDay(min) : undefined}
          endMonth={max ? startOfDay(max) : undefined}
        />
        <div className="flex items-center justify-between border-t px-3 py-2">
          <Button type="button" variant="ghost" size="sm" onClick={() => { onChange?.(""); setOpen(false); }} className="text-muted-foreground">Clear</Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              const t = toISO(new Date());
              if ((min && t < min) || (max && t > max)) return;
              onChange?.(t);
              setOpen(false);
            }}
            className="font-semibold text-primary hover:text-primary"
          >
            Today
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export { DatePicker };
