import {
  Trees,
  MapPin,
  UtensilsCrossed,
  DoorClosed,
  DoorOpen,
  AppWindow,
  ConciergeBell,
  ChefHat,
} from "lucide-react";
import { PlantTop } from "./FloorDecor";
import {
  EntranceFixture,
  BarCounterFixture,
  HostStandFixture,
  KitchenPassFixture,
  PartitionFixture,
  WalkwayFixture,
} from "./FloorFixtures";

/** Renders the visual body of a floor fixture (wall, door, bar counter, zone...) by type. */
export default function FixtureContent({ item, width, height }) {
  switch (item.type) {
    case "entrance":
      return <EntranceFixture />;
    case "bar-counter":
      return <BarCounterFixture width={width} />;
    case "kitchen-pass":
      return <KitchenPassFixture />;
    case "garden-patio":
      return (
        <div className="flex h-full w-full items-center justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <Trees
              key={i}
              className={`text-emerald-500/80 ${
                i === 1 ? "h-7 w-7" : "h-5 w-5 translate-y-1"
              }`}
            />
          ))}
        </div>
      );
    case "host-stand":
      return <HostStandFixture />;
    case "plant":
      return <PlantTop className="h-full w-full" />;
    case "partition":
      return (
        <PartitionFixture vertical={height >= width} width={width} height={height} />
      );
    case "walking-area":
      return (
        <WalkwayFixture
          vertical={height > width}
          label={item.label || "Walkway"}
        />
      );
    case "wall": {
      // Architectural Solid Wall: Dark charcoal slate frame with metallic inner trim and warm recessed lights
      const vertical = height >= width;
      return (
        <div className="relative h-full w-full overflow-hidden rounded-sm bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-[0_8px_16px_-4px_rgba(15,23,42,0.5)] ring-1 ring-slate-700/80">
          <div
            className="absolute inset-0"
            style={{
              background: vertical
                ? "linear-gradient(90deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.05) 25%, transparent 60%, rgba(0,0,0,0.4) 100%)"
                : "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.05) 25%, transparent 60%, rgba(0,0,0,0.4) 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage: vertical
                ? "repeating-linear-gradient(180deg, transparent 0px, transparent 38px, rgba(255,255,255,0.4) 38px, rgba(255,255,255,0.4) 40px)"
                : "repeating-linear-gradient(90deg, transparent 0px, transparent 38px, rgba(255,255,255,0.4) 38px, rgba(255,255,255,0.4) 40px)",
            }}
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-around opacity-75">
            <div className="h-1.5 w-1.5 rounded-full bg-amber-200 shadow-[0_0_8px_3px_rgba(251,191,36,0.6)]" />
            {((vertical && height > 100) || (!vertical && width > 100)) && (
              <div className="h-1.5 w-1.5 rounded-full bg-amber-200 shadow-[0_0_8px_3px_rgba(251,191,36,0.6)]" />
            )}
          </div>
          {((vertical && height > 70) || (!vertical && width > 70)) && (
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[7px] font-bold uppercase tracking-[0.22em] text-slate-300/80"
              style={vertical ? { writingMode: "vertical-rl" } : undefined}
            >
              Wall
            </span>
          )}
        </div>
      );
    }
    case "glass-wall": {
      // Architectural Framed Glass Wall: Chrome/aluminum posts with double glazed blue-tinted glass and specular glare
      const vertical = height >= width;
      const along = vertical ? "180deg" : "90deg";
      return (
        <div
          className="relative h-full w-full overflow-hidden rounded-[3px] border-2 border-sky-400/80 shadow-[0_6px_16px_-3px_rgba(14,165,233,0.35)]"
          style={{
            background:
              "linear-gradient(135deg, rgba(186,230,253,0.85) 0%, rgba(125,211,252,0.4) 45%, rgba(56,189,248,0.7) 100%)",
            backdropFilter: "blur(3px)",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(120deg, transparent 0px, transparent 12px, rgba(255,255,255,0.65) 12px, rgba(255,255,255,0.65) 15px, transparent 15px, transparent 36px)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `repeating-linear-gradient(${along}, transparent 0px, transparent 40px, #38bdf8 40px, #38bdf8 43px)`,
            }}
          />
          {((vertical && height > 70) || (!vertical && width > 70)) && (
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-sky-950/70 px-1 py-0.5 text-[7px] font-bold uppercase tracking-[0.2em] text-sky-200"
              style={vertical ? { writingMode: "vertical-rl" } : undefined}
            >
              Glass Wall
            </span>
          )}
        </div>
      );
    }
    case "half-wall": {
      // Half Wall: Slate stone base + brass top rail with polished finish
      const vertical = height >= width;
      const dir = vertical ? "90deg" : "180deg";
      const along = vertical ? "180deg" : "90deg";
      return (
        <div
          className="relative h-full w-full overflow-hidden rounded-[3px] border border-amber-900/60 shadow-[0_4px_12px_-2px_rgba(28,25,23,0.4)]"
          style={{
            background: `linear-gradient(${dir}, #d97706 0%, #b45309 18%, #78350f 28%, #475569 28%, #334155 70%, #1e293b 100%)`,
          }}
        >
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: `repeating-linear-gradient(${along}, transparent 0px, transparent 20px, rgba(255,255,255,0.2) 20px, rgba(255,255,255,0.2) 21px)`,
            }}
          />
          {((vertical && height > 70) || (!vertical && width > 70)) && (
            <span
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded bg-slate-900/80 px-1 py-0.5 text-[7px] font-bold uppercase tracking-[0.2em] text-amber-200"
              style={vertical ? { writingMode: "vertical-rl" } : undefined}
            >
              Half Wall
            </span>
          )}
        </div>
      );
    }
    case "door":
      return (
        <div className="flex h-full w-full items-center justify-center gap-1.5 rounded-lg border-2 border-amber-700/60 bg-amber-50/70 shadow-sm dark:border-amber-500/50 dark:bg-amber-950/30">
          <DoorClosed className="h-4 w-4 shrink-0 text-amber-800 dark:text-amber-300" />
          <span className="text-[9px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            Door
          </span>
        </div>
      );
    case "double-door":
      return (
        <div className="flex h-full w-full items-center justify-center gap-1.5 rounded-lg border-2 border-amber-700/60 bg-amber-50/70 shadow-sm dark:border-amber-500/50 dark:bg-amber-950/30">
          <DoorOpen className="h-4 w-4 shrink-0 text-amber-800 dark:text-amber-300" />
          <span className="text-[9px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            Double Door
          </span>
        </div>
      );
    case "window":
      return (
        <div className="flex h-full w-full items-center justify-center gap-1.5 rounded-lg border-2 border-sky-400/70 bg-sky-50/70 shadow-sm dark:border-sky-500/50 dark:bg-sky-950/30">
          <AppWindow className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-300" />
          <span className="text-[9px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
            Window
          </span>
        </div>
      );
    case "pillar":
      return (
        <div className="h-full w-full rounded-md border-2 border-slate-600 bg-gradient-to-br from-slate-400 to-slate-600 shadow-inner dark:border-slate-400 dark:from-slate-600 dark:to-slate-800" />
      );
    case "service-station":
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 rounded-xl border-[3px] border-dashed border-violet-300 bg-violet-50/70 dark:border-violet-700 dark:bg-violet-950/30">
          <ConciergeBell className="h-4 w-4 text-violet-500" />
          <span className="text-[9px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-300">
            Service Station
          </span>
        </div>
      );
    case "zone-dining":
      return (
        <div className="flex h-full w-full items-center justify-center gap-1.5 rounded-full border-2 border-emerald-300 bg-emerald-50/80 px-2 shadow-sm dark:border-emerald-700 dark:bg-emerald-950/30">
          <UtensilsCrossed className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-300" />
          <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
            Dining Area
          </span>
        </div>
      );
    case "zone-kitchen":
      return (
        <div className="flex h-full w-full items-center justify-center gap-1.5 rounded-full border-2 border-rose-300 bg-rose-50/80 px-2 shadow-sm dark:border-rose-700 dark:bg-rose-950/30">
          <ChefHat className="h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-300" />
          <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
            Kitchen Area
          </span>
        </div>
      );
    case "divider":
      return (
        <div
          className="h-full w-full rounded-sm bg-slate-400/80 shadow-inner dark:bg-slate-400/40"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(0,0,0,0.1) 0px, rgba(0,0,0,0.1) 3px, transparent 3px, transparent 8px)",
          }}
        />
      );
    default:
      return <MapPin className="h-4 w-4 text-slate-400" />;
  }
}
