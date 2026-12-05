import { Slider } from "@/components/ui/slider";

export function SliderRow({ icon: Icon, label, value, min, max, step = 1, onChange, suffix = "" }) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
      <span className="w-16 shrink-0 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(v) => onChange(Number(Array.isArray(v) ? v[0] : v))}
        aria-label={label}
        className="flex-1"
      />
      <span className="w-11 shrink-0 text-right text-[11px] font-semibold tabular-nums text-slate-600">
        {value}
        {suffix}
      </span>
    </div>
  );
}
