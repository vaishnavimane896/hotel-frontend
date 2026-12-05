import {
  FlipHorizontal2,
  FlipVertical2,
  RotateCcw,
  RotateCw,
  RefreshCw,
  Sun,
  Contrast,
  Droplets,
  ZoomIn,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SliderRow } from "./SliderRow";
import { ToolButton } from "./ToolButton";
import { PRESETS } from "./photoEditorConfig";

const FILTER_SLIDERS = [
  { key: "b", icon: Sun, label: "Bright", min: 50, max: 150 },
  { key: "c", icon: Contrast, label: "Contrast", min: 50, max: 150 },
  { key: "s", icon: Droplets, label: "Color", min: 0, max: 200 },
];

/** Quick tools, transform sliders and filter presets. */
export function PhotoEditorControls({ state, patch, preset, setPreset, applyPreset }) {
  return (
    <>
      {/* Quick tools */}
      <div className="flex gap-2">
        <ToolButton icon={RotateCcw} label="Left" onClick={() => patch({ rotation: (state.rotation - 90) % 360 })} />
        <ToolButton icon={RotateCw} label="Right" onClick={() => patch({ rotation: (state.rotation + 90) % 360 })} />
        <ToolButton icon={FlipHorizontal2} label="Flip H" active={state.flipX} onClick={() => patch({ flipX: !state.flipX })} />
        <ToolButton icon={FlipVertical2} label="Flip V" active={state.flipY} onClick={() => patch({ flipY: !state.flipY })} />
      </div>

      {/* Transform sliders */}
      <div className="space-y-3 rounded-2xl border border-primary-100 bg-primary-50/40 p-4">
        <SliderRow icon={ZoomIn} label="Zoom" min={1} max={4} step={0.01} value={state.zoom} onChange={(v) => patch({ zoom: v })} suffix="x" />
        <SliderRow icon={RefreshCw} label="Tilt" min={-45} max={45} value={state.tilt} onChange={(v) => patch({ tilt: v })} suffix="°" />
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Filters</p>
        <div className="grid grid-cols-4 gap-2">
          {PRESETS.map((p) => (
            <Button variant="ghost"
              key={p.id}
              type="button"
              onClick={() => applyPreset(p)}
              className={`h-auto rounded-xl border px-2 py-2 text-[11px] font-bold transition-colors ${
                preset === p.id
                  ? "border-primary-300 bg-primary-50 text-primary"
                  : "border-border bg-card text-slate-600 hover:bg-primary-50/50"
              }`}
            >
              {p.label}
            </Button>
          ))}
        </div>
        <div className="space-y-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
          {FILTER_SLIDERS.map(({ key, icon, label, min, max }) => (
            <SliderRow
              key={key}
              icon={icon}
              label={label}
              min={min}
              max={max}
              value={state[key]}
              onChange={(v) => { setPreset("custom"); patch({ [key]: v }); }}
              suffix="%"
            />
          ))}
        </div>
      </div>
    </>
  );
}
