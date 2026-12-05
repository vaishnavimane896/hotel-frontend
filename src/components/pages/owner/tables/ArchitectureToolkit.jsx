import * as React from "react";
import {
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  RectangleVertical,
  Blinds,
  SquareDashed,
  PanelBottom,
  DoorClosed,
  DoorOpen,
  AppWindow,
  Square,
  RectangleHorizontal,
  Circle,
  Armchair,
  Sofa,
  Wine,
  Monitor,
  UtensilsCrossed,
  Leaf,
  Columns3,
  ConciergeBell,
  Footprints,
  ChefHat,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const TOOLKIT_SECTIONS = [
  {
    key: "walls",
    title: "Walls & Partitions",
    accent: "bg-slate-400",
    items: [
      { key: "wall", label: "Wall", icon: RectangleVertical },
      { key: "glass-wall", label: "Glass Wall", icon: Blinds },
      { key: "partition", label: "Partition", icon: SquareDashed },
      { key: "half-wall", label: "Half Wall", icon: PanelBottom },
    ],
  },
  {
    key: "openings",
    title: "Doors & Windows",
    accent: "bg-amber-400",
    items: [
      { key: "door", label: "Door", icon: DoorClosed },
      { key: "double-door", label: "Double Door", icon: DoorOpen },
      { key: "window", label: "Window", icon: AppWindow },
    ],
  },
  {
    key: "tables",
    title: "Tables & Seating",
    accent: "bg-primary-400",
    items: [
      { key: "Square", label: "Square", icon: Square },
      { key: "Rectangle", label: "Rectangle", icon: RectangleHorizontal },
      { key: "Round", label: "Round", icon: Circle },
      { key: "Booth", label: "Booth", icon: Armchair },
      { key: "High Top", label: "High Top", icon: Wine },
      { key: "Sofa", label: "Sofa", icon: Sofa },
    ],
  },
  {
    key: "fixtures",
    title: "Fixtures",
    accent: "bg-violet-400",
    items: [
      { key: "bar-counter", label: "Bar Counter", icon: Wine },
      { key: "host-stand", label: "Host Stand", icon: Monitor },
      { key: "kitchen-pass", label: "Kitchen Pass", icon: UtensilsCrossed },
      { key: "plant", label: "Plant", icon: Leaf },
      { key: "pillar", label: "Pillar", icon: Columns3 },
      { key: "service-station", label: "Service Station", icon: ConciergeBell },
    ],
  },
  {
    key: "zones",
    title: "Zones",
    accent: "bg-emerald-400",
    items: [
      { key: "walking-area", label: "Walking Area", icon: Footprints },
      { key: "zone-dining", label: "Dining Area", icon: UtensilsCrossed },
      { key: "zone-kitchen", label: "Kitchen Area", icon: ChefHat },
    ],
  },
];

/** Mini previews that match the architectural wall styles drawn on the floor. */
const WALL_SWATCHES = {
  wall: {
    background:
      "linear-gradient(135deg, #1e293b 0%, #334155 50%, #0f172a 100%)",
    border: "1.5px solid #64748b",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.3), 0 2px 4px rgba(0,0,0,0.3)",
  },
  "glass-wall": {
    background:
      "linear-gradient(135deg, rgba(56,189,248,0.9) 0%, rgba(186,230,253,0.7) 50%, rgba(14,165,233,0.85) 100%)",
    border: "1.5px solid #0284c7",
    boxShadow: "inset 0 0 4px rgba(255,255,255,0.8), 0 2px 4px rgba(14,165,233,0.25)",
  },
  partition: {
    background:
      "linear-gradient(90deg, #78350f 0%, #b45309 25%, #d97706 50%, #b45309 75%, #78350f 100%)",
    border: "1.5px solid #451a03",
    borderRadius: "999px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.25)",
  },
  "half-wall": {
    background:
      "linear-gradient(180deg, #d97706 0%, #92400e 35%, #475569 35%, #1e293b 100%)",
    border: "1.5px solid #334155",
    boxShadow: "0 2px 4px rgba(0,0,0,0.25)",
  },
};

function ToolkitItemButton({ sectionKey, item, onAdd }) {
  const Icon = item.icon;
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDragStart = (event) => {
    event.dataTransfer.effectAllowed = "copy";
    event.dataTransfer.setData(
      "application/x-toolkit-item",
      JSON.stringify({ section: sectionKey, item: item.key }),
    );
    setIsDragging(true);
  };

  return (
    <Button variant="ghost"
      type="button"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={() => setIsDragging(false)}
      onClick={() => onAdd?.(sectionKey, item.key)}
      title={`Drag onto the floor, or click to add "${item.label}"`}
      className={`h-auto justify-start group/item relative flex cursor-grab flex-col items-center gap-1.5 rounded-xl border border-slate-200/80 bg-card px-1 py-2.5 text-center shadow-sm transition-all active:cursor-grabbing hover:-translate-y-0.5 hover:border-primary-300 hover:bg-primary-50 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:hover:border-primary-800 dark:hover:bg-primary-950/30 ${
        isDragging ? "opacity-40" : "opacity-100"
      }`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-colors group-hover/item:bg-primary-500 group-hover/item:text-white dark:bg-slate-800 dark:text-slate-300">
        {sectionKey === "walls" && WALL_SWATCHES[item.key] ? (
          <span
            className="h-5 w-3 rounded-[3px] shadow-sm transition-transform group-hover/item:scale-110"
            style={WALL_SWATCHES[item.key]}
          />
        ) : (
          <Icon className="h-4 w-4" />
        )}
      </span>
      <span className="whitespace-nowrap text-[9px] font-semibold leading-tight text-slate-600 dark:text-slate-300">
        {item.label}
      </span>
    </Button>
  );
}

export default function ArchitectureToolkit({
  open = true,
  onToggle,
  onAdd,
  tableCount = 0,
  decorCount = 0,
  onClearTables,
  onClearAll,
}) {
  const clearAction = (sectionKey) => {
    if (sectionKey === "tables" && onClearTables)
      return { label: "Remove all", count: tableCount, run: onClearTables };
    if (sectionKey === "walls" && onClearAll)
      return {
        label: "Clear all",
        count: tableCount + decorCount,
        run: onClearAll,
        hint: "Removes every table and fixture in one go",
      };
    return null;
  };

  return (
    <div className="w-full shrink-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-card shadow-sm dark:border-slate-800 dark:bg-slate-900 md:w-64">
      <Button variant="ghost"
        type="button"
        onClick={onToggle}
        className="h-auto border-0 flex w-full items-center justify-between gap-2 border-b border-slate-200/80 bg-gradient-to-r from-slate-50 to-white px-4 py-3 text-left dark:border-slate-800 dark:from-slate-900 dark:to-slate-900/60"
      >
        <span className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-500/10 text-primary-600 dark:text-primary-400">
            <LayoutGrid className="h-3.5 w-3.5" />
          </span>
          <span className="text-sm font-bold">Architecture Toolkit</span>
        </span>
        {open ? (
          <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
        )}
      </Button>

      {open && (
        <div className="max-h-[600px] space-y-5 overflow-y-auto p-4">
          <p className="-mt-1 text-[10px] leading-relaxed text-muted-foreground">
            Drag an item onto the floor, or click it to drop it in automatically.
          </p>
          {TOOLKIT_SECTIONS.map((section) => {
            const clear = clearAction(section.key);
            return (
            <div key={section.key}>
              <div className="mb-2 flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${section.accent}`} />
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {section.title}
                </p>
                {clear && (
                  <Button variant="ghost"
                    type="button"
                    disabled={clear.count === 0}
                    onClick={clear.run}
                    title={clear.hint || `${clear.label} (${clear.count})`}
                    className="h-auto border-0 justify-start ml-auto inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[9px] font-semibold text-rose-600 transition-colors hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40 dark:text-rose-400 dark:hover:bg-rose-950/30"
                  >
                    <Trash2 className="h-3 w-3" />
                    {clear.label}
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {section.items.map((item) => (
                  <ToolkitItemButton
                    key={item.key}
                    sectionKey={section.key}
                    item={item}
                    onAdd={onAdd}
                  />
                ))}
              </div>
            </div>
            );
          })}
        </div>
      )}
    </div>
  );
}