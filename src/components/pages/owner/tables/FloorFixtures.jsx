import { UtensilsCrossed, Monitor, Wine } from "lucide-react";

/* ====================================================================== */
/*  Fixtures                                                              */
/* ====================================================================== */

const WOOD = "linear-gradient(180deg, #8a5a2b 0%, #5d3a1a 55%, #3f2610 100%)";
const MARBLE =
  "linear-gradient(135deg, #ffffff 0%, #f4efe7 45%, #e7dfd2 100%)";

export function EntranceFixture() {
  return (
    <div className="flex h-full w-full flex-col items-center">
      <div
        className="flex h-[58%] w-full items-center justify-center rounded-md border border-emerald-950 shadow-[0_6px_14px_rgba(0,0,0,0.3)]"
        style={{ background: "linear-gradient(180deg, #1f6b46, #124a30)" }}
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
          Entrance
        </span>
      </div>
      <div
        className="mt-0.5 w-[34%] flex-1"
        style={{
          background:
            "linear-gradient(90deg, #8d8a86, #b9b5af 45%, #8d8a86)",
        }}
      />
    </div>
  );
}

export function BarCounterFixture({ width }) {
  const stools = Math.max(4, Math.round(width / 44));
  return (
    <div className="relative flex h-full w-full flex-col">
      {/* back shelf */}
      <div
        className="relative h-[18px] w-[96%] self-center rounded-t-md"
        style={{ background: WOOD }}
      >
        <div className="absolute inset-x-2 bottom-[1px] flex items-end justify-around">
          {Array.from({ length: Math.round(width / 12) }).map((_, i) => (
            <span
              key={i}
              className="w-[4px] rounded-t-sm"
              style={{
                height: 6 + ((i * 5) % 9),
                background: ["#d97706", "#16a34a", "#e5e7eb", "#b91c1c", "#2563eb"][i % 5],
              }}
            />
          ))}
        </div>
      </div>
      {/* counter */}
      <div
        className="flex h-9 items-center justify-center gap-1.5 rounded-xl border-2 border-amber-300/90 shadow-[0_6px_12px_rgba(0,0,0,0.25)]"
        style={{ background: MARBLE }}
      >
        <Wine className="h-3.5 w-3.5 text-stone-700" />
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-800">
          Bar Counter
        </span>
      </div>
      {/* stools */}
      <div className="mt-1.5 flex justify-around px-3">
        {Array.from({ length: stools }).map((_, i) => (
          <span
            key={i}
            className="h-[18px] w-[18px] rounded-full border-2 border-emerald-950"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, #4ba67a, #1f5f3e 70%)",
              boxShadow: "0 2px 3px rgba(0,0,0,0.35)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function HostStandFixture() {
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-xl border-2 border-amber-200 shadow-[0_6px_14px_rgba(0,0,0,0.25),0_0_18px_rgba(251,191,36,0.35)]"
      style={{
        background: "linear-gradient(180deg, #f4dcb4 0%, #dcb582 100%)",
      }}
    >
      <Monitor className="h-4 w-4 text-stone-800" />
      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-800">
        Host Stand
      </span>
    </div>
  );
}

export function KitchenPassFixture() {
  return (
    <div
      className="flex h-full w-full items-center justify-center gap-2 rounded-xl border-2 border-amber-300/90 shadow-[0_6px_14px_rgba(0,0,0,0.22)]"
      style={{
        background:
          "linear-gradient(180deg, #f3efe9 0%, #e1dacd 100%)",
        boxShadow:
          "inset 0 0 0 4px rgba(255,255,255,0.55), 0 6px 14px rgba(0,0,0,0.22)",
      }}
    >
      <UtensilsCrossed className="h-4 w-4 text-stone-700" />
      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-stone-800">
        Kitchen Pass
      </span>
    </div>
  );
}

export function PartitionFixture({ vertical, width, height }) {
  const leaf =
    "radial-gradient(ellipse at 30% 40%, #7bd88a 0 20%, transparent 21%), radial-gradient(ellipse at 70% 65%, #4cb35a 0 24%, transparent 25%), radial-gradient(circle at 50% 50%, #2f9e4f 0 46%, #1a6b35 47% 62%, transparent 63%)";
  const tile = vertical ? `100% ${Math.max(width + 10, 24)}px` : `${Math.max(height + 10, 24)}px 100%`;
  return (
    <div className="relative h-full w-full">
      {/* walnut spine with warm light */}
      <div
        className="absolute inset-0 rounded-sm shadow-[0_4px_10px_rgba(0,0,0,0.35)]"
        style={{
          background: vertical
            ? "linear-gradient(90deg, #3f2610, #8a5a2b 50%, #3f2610)"
            : "linear-gradient(180deg, #3f2610, #8a5a2b 50%, #3f2610)",
        }}
      />
      {/* greenery */}
      <div
        className="absolute"
        style={{
          inset: vertical ? "4px -7px" : "-7px 4px",
          backgroundImage: leaf,
          backgroundSize: tile,
          backgroundRepeat: vertical ? "repeat-y" : "repeat-x",
        }}
      />
      {/* wall lights */}
      {[0.28, 0.72].map((p) => (
        <span
          key={p}
          className="absolute h-1.5 w-1.5 rounded-full bg-amber-200"
          style={{
            left: vertical ? "50%" : `${p * 100}%`,
            top: vertical ? `${p * 100}%` : "50%",
            transform: "translate(-50%, -50%)",
            boxShadow: "0 0 8px 4px rgba(251,191,36,0.65)",
          }}
        />
      ))}
    </div>
  );
}

export function WalkwayFixture({ vertical, label }) {
  const text =
    "text-[9px] font-bold uppercase tracking-[0.2em] text-white/90 whitespace-nowrap";
  const dash = "border-white/70 border-dashed";
  return (
    <div
      className={`flex h-full w-full items-center justify-center gap-2 rounded-[3px] bg-stone-600/45 ${
        vertical ? "flex-col py-2" : "px-3"
      }`}
    >
      <span className="text-[10px] leading-none text-white/80">{vertical ? "▲" : "◄"}</span>
      <span className={`flex-1 ${vertical ? "border-l-[1.5px]" : "border-t-[1.5px]"} ${dash}`} />
      <span className={text} style={vertical ? { writingMode: "vertical-rl" } : undefined}>
        {label}
      </span>
      <span className={`flex-1 ${vertical ? "border-l-[1.5px]" : "border-t-[1.5px]"} ${dash}`} />
      <span className="text-[10px] leading-none text-white/80">{vertical ? "▼" : "►"}</span>
    </div>
  );
}
