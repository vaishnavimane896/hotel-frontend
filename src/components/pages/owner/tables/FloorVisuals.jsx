import * as React from "react";
import { Users, UtensilsCrossed, Monitor, Wine } from "lucide-react";
import { Button } from "@/components/ui/button";

/* ====================================================================== */
/*  Visual building blocks for the "modern restaurant" floor plan.        */
/*  Pure presentation – all drag / select / status logic stays in         */
/*  TablesModule.jsx.                                                     */
/* ====================================================================== */

/* ---------- floor + frame ---------- */

export const FLOOR_TILE_STYLE = (showGrid = true) => ({
  backgroundColor: "#efe0cb",
  backgroundImage: [
    "radial-gradient(ellipse at 50% 0%, rgba(255,236,190,0.75), transparent 60%)",
    "radial-gradient(ellipse at 50% 112%, rgba(120,70,20,0.28), transparent 60%)",
    "repeating-linear-gradient(115deg, transparent 0 140px, rgba(150,120,80,0.07) 141px 143px)",
    ...(showGrid
      ? [
          "linear-gradient(rgba(140,105,60,0.13) 1px, transparent 1px)",
          "linear-gradient(90deg, rgba(140,105,60,0.13) 1px, transparent 1px)",
        ]
      : []),
  ].join(","),
  backgroundSize: showGrid
    ? "auto, auto, auto, 98px 98px, 98px 98px"
    : "auto, auto, auto" });

/** Glass window strips + warm wall lights around the room (decorative). */
export function FloorFrameDecor() {
  const glass =
    "linear-gradient(135deg, #cfe6fb 0%, #8ec1ee 45%, #dff0ff 100%)";
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      {/* left + right windows */}
      {["left-0", "right-0"].map((side) => (
        <div
          key={side}
          className={`absolute ${side} top-14 bottom-14 w-3 border-y border-stone-900/60 shadow-[0_0_0_1px_rgba(0,0,0,0.25)]`}
          style={{ background: glass }}
        >
          <div
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage:
                "repeating-linear-gradient(180deg, transparent 0 58px, rgba(30,41,59,0.55) 58px 60px)" }}
          />
        </div>
      ))}
      {/* bottom windows */}
      <div
        className="absolute bottom-0 left-12 right-12 h-4 border-x border-stone-900/60"
        style={{ background: glass }}
      >
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0 148px, rgba(30,41,59,0.55) 148px 150px)" }}
        />
      </div>
      {/* ambient wall lamps */}
      {[8, 22, 38, 62, 78, 92].map((p) => (
        <span
          key={p}
          className="absolute top-4 h-1.5 w-1.5 rounded-full bg-amber-200"
          style={{ left: `${p}%`, boxShadow: "0 0 16px 10px rgba(251,191,36,0.42)" }}
        />
      ))}
      {[30, 70].map((p) => (
        <React.Fragment key={p}>
          <span
            className="absolute left-5 h-1.5 w-1.5 rounded-full bg-amber-200"
            style={{ top: `${p}%`, boxShadow: "0 0 16px 10px rgba(251,191,36,0.35)" }}
          />
          <span
            className="absolute right-5 h-1.5 w-1.5 rounded-full bg-amber-200"
            style={{ top: `${p}%`, boxShadow: "0 0 16px 10px rgba(251,191,36,0.35)" }}
          />
        </React.Fragment>
      ))}
      {/* warm wall-wash glow */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-amber-200/35 to-transparent" />
    </div>
  );
}

/* ---------- plants ---------- */

export function PlantTop({ className = "" }) {
  const leaves = Array.from({ length: 9 });
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="pl-a" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#7be08a" />
          <stop offset="55%" stopColor="#2f9e4f" />
          <stop offset="100%" stopColor="#14532d" />
        </radialGradient>
        <radialGradient id="pl-b" cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#bbf7a0" />
          <stop offset="60%" stopColor="#4cb35a" />
          <stop offset="100%" stopColor="#1f7a3a" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="52" r="46" fill="rgba(0,0,0,0.18)" />
      {leaves.map((_, i) => (
        <ellipse
          key={`o${i}`}
          cx="50"
          cy="22"
          rx="11"
          ry="26"
          fill="url(#pl-a)"
          stroke="#0f3d20"
          strokeWidth="1.2"
          transform={`rotate(${i * 40} 50 50)`}
        />
      ))}
      {leaves.slice(0, 7).map((_, i) => (
        <ellipse
          key={`i${i}`}
          cx="50"
          cy="32"
          rx="8"
          ry="18"
          fill="url(#pl-b)"
          stroke="#14532d"
          strokeWidth="1"
          transform={`rotate(${i * 51 + 18} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="7" fill="#365314" />
    </svg>
  );
}

/* ---------- chairs ---------- */

export const CHAIR_TONES = {
  green: { a: "#3d9163", b: "#1f5f3e", edge: "#10402a" },
  red: { a: "#dc7266", b: "#b0433a", edge: "#7a2a24" },
  orange: { a: "#eba04a", b: "#c46f16", edge: "#8a4a0c" },
  blue: { a: "#3f8fcf", b: "#1f5f9a", edge: "#12406b" } };

const TONE_CYCLE = ["green", "red", "orange", "blue"];
const TONE_BY_NUMBER = {
  "T-01": "green",
  "T-02": "red",
  "T-03": "orange",
  "T-04": "blue",
  "T-05": "green",
  "T-06": "green",
  "T-07": "green",
  "T-08": "red",
  "T-09": "red",
  "T-10": "green" };

export function getChairTone(table) {
  if (table.chairColor && CHAIR_TONES[table.chairColor]) return table.chairColor;
  if (TONE_BY_NUMBER[table.number]) return TONE_BY_NUMBER[table.number];
  const n = parseInt(String(table.number).replace(/\D/g, ""), 10) || 0;
  return TONE_CYCLE[n % TONE_CYCLE.length];
}

const CHAIR_W = 30;
const CHAIR_H = 24;

function Chair({ cx, cy, rotate = 0, tone }) {
  const t = CHAIR_TONES[tone] || CHAIR_TONES.green;
  return (
    <div
      className="absolute"
      style={{
        left: cx - CHAIR_W / 2,
        top: cy - CHAIR_H / 2,
        width: CHAIR_W,
        height: CHAIR_H,
        transform: `rotate(${rotate}deg)`,
        borderRadius: "11px 11px 6px 6px",
        background: `linear-gradient(180deg, ${t.a}, ${t.b})`,
        border: `1.5px solid ${t.edge}`,
        boxShadow:
          "0 2px 4px rgba(0,0,0,0.35), inset 0 2px 2px rgba(255,255,255,0.25)" }}
    >
      <div
        className="absolute inset-x-1.5 top-[3px] h-[5px] rounded-full"
        style={{ background: "rgba(255,255,255,0.18)" }}
      />
    </div>
  );
}

/* ---------- table geometry ---------- */

export function getTableGeometry(table) {
  const cap = Math.max(1, Math.min(table.capacity || 4, 12));
  const shape = table.shape;
  if (shape === "Round" || shape === "High Top") {
    const d = shape === "High Top" ? 76 : cap <= 4 ? 88 : 100;
    return { w: d, h: d, round: true, cap };
  }
  const perSide = cap <= 4 ? Math.ceil(cap / 2) : cap <= 6 ? 2 : Math.ceil((cap - 2) / 2);
  const minW = shape === "Rectangle" ? 112 : 96;
  const w = Math.max(minW, perSide * 44 + 8);
  return { w, h: 88, round: false, cap, perSide };
}

function chairSlots(geo) {
  const { w, h, cap, round } = geo;
  const slots = [];
  if (round) {
    const r = w / 2 + 9;
    for (let i = 0; i < cap; i++) {
      const ang = (i / cap) * 2 * Math.PI - Math.PI / 2;
      slots.push({
        cx: w / 2 + Math.cos(ang) * r,
        cy: h / 2 + Math.sin(ang) * r,
        rotate: (ang * 180) / Math.PI + 90 });
    }
    return slots;
  }
  const hasEnds = cap > 4;
  const sideSeats = hasEnds ? cap - 2 : cap;
  const top = Math.ceil(sideSeats / 2);
  const bottom = sideSeats - top;
  const spread = (count, i) => ((i + 0.5) / count) * w;
  for (let i = 0; i < top; i++) slots.push({ cx: spread(top, i), cy: -8, rotate: 0 });
  for (let i = 0; i < bottom; i++) slots.push({ cx: spread(bottom, i), cy: h + 8, rotate: 180 });
  if (hasEnds) {
    slots.push({ cx: -8, cy: h / 2, rotate: -90 });
    slots.push({ cx: w + 8, cy: h / 2, rotate: 90 });
  }
  return slots;
}

/* ---------- table surface ---------- */

const STATUS_RGB = {
  Available: "16,185,129",
  Occupied: "244,63,94",
  Reserved: "245,158,11",
  Cleaning: "14,165,233",
  "Out of Service": "100,116,139" };

const PILL = {
  Available: "border-emerald-400 text-emerald-600",
  Occupied: "border-rose-400 text-rose-600",
  Reserved: "border-amber-400 text-amber-600",
  Cleaning: "border-sky-400 text-sky-600",
  "Out of Service": "border-slate-400 text-muted-foreground" };

export function StatusPillCard({ status, dotClass, onClick, className = "" }) {
  return (
    <Button variant="ghost"
      type="button"
      onClick={onClick}
      title="Click to cycle table status"
      className={`h-auto pointer-events-auto cursor-pointer whitespace-nowrap rounded-full border-[1.5px] bg-card px-2.5 py-[3px] text-[10px] font-bold leading-none shadow-md transition hover:scale-105 active:scale-95 ${
        PILL[status] || PILL.Available
      } ${className}`}
    >
      <span className={`mr-1 inline-block h-1.5 w-1.5 rounded-full align-middle ${dotClass}`} />
      {status}
    </Button>
  );
}

export function TableArt({
  table,
  geo,
  showNumber = true,
  showCapacity = true,
  active = false,
  dragging = false }) {
  const tone = getChairTone(table);
  const t = CHAIR_TONES[tone];
  const { w, h, round } = geo;
  const slots = chairSlots(geo);
  const isBooth = table.shape === "Booth";
  const plates = Math.min(3, Math.max(2, Math.ceil(geo.cap / 3)));
  const shortName = (table.name || table.section || "").replace(/\s+\d+$/, "");
  const rgb = STATUS_RGB[table.status] || STATUS_RGB.Available;
  const busy = table.status === "Occupied" || table.status === "Reserved";

  return (
    <div className="relative" style={{ width: w, height: h }}>
      {/* floor rug under round tables */}
      {round && (
        <div
          className="pointer-events-none absolute -z-10 rounded-full"
          style={{
            inset: -34,
            background:
              "repeating-radial-gradient(circle, rgba(160,60,40,0.16) 0 6px, rgba(255,255,255,0.10) 7px 12px)",
            border: "2px solid rgba(160,60,40,0.22)" }}
        />
      )}

      {/* status glow (pulses while seated / reserved) */}
      <div
        className={`pointer-events-none absolute -z-10 rounded-full ${
          busy ? "animate-pulse motion-reduce:animate-none" : ""
        }`}
        style={{
          inset: -18,
          background: `radial-gradient(circle, rgba(${rgb},0.4), transparent 68%)` }}
      />

      {/* soft contact shadow */}
      <div
        className="pointer-events-none absolute left-1/2 top-[55%] -z-10 -translate-x-1/2 rounded-full bg-black/25 blur-lg"
        style={{ width: w + 30, height: h * 0.8 }}
      />

      {/* booth benches */}
      {isBooth && (
        <>
          {[-12, h - 8].map((y, i) => (
            <div
              key={i}
              className="absolute left-[-6px] right-[-6px] h-5 rounded-lg"
              style={{
                top: y,
                background: `linear-gradient(180deg, ${t.a}, ${t.b})`,
                border: `1.5px solid ${t.edge}`,
                boxShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
            />
          ))}
        </>
      )}

      {/* chairs (under the table top) */}
      {!isBooth &&
        slots.map((s, i) => <Chair key={i} {...s} tone={tone} />)}

      {/* table top */}
      <div
        className={`absolute inset-0 overflow-hidden ${round ? "rounded-full" : "rounded-[18px]"} ${
          dragging ? "scale-105" : ""
        } transition-transform`}
        style={{
          background:
            "linear-gradient(145deg, #ffffff 0%, #f6f1ea 55%, #e5ddd1 100%)",
          border: round ? "3px solid #ece4d8" : "3px solid #d9b47a",
          boxShadow: active
            ? "0 0 0 4px rgba(249,115,22,0.45), 0 8px 18px rgba(0,0,0,0.25)"
            : "0 6px 14px rgba(0,0,0,0.22), inset 0 1px 2px rgba(255,255,255,0.9)" }}
      >
        {/* place settings */}
        <div className="absolute inset-x-3 top-[7px] flex items-center justify-between">
          {Array.from({ length: plates }).map((_, i) => (
            <span
              key={i}
              className="h-[15px] w-[15px] rounded-full border border-stone-300 bg-card shadow-[inset_0_0_0_3px_#f3efe9]"
            />
          ))}
        </div>
        {/* centrepiece */}
        <PlantTop className="absolute left-1/2 top-[4px] h-[18px] w-[18px] -translate-x-1/2" />
      </div>

      {/* label card */}
      <div
        className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-[40%] flex-col items-center rounded-lg bg-white/95 px-1.5 py-1 text-center shadow-[0_3px_8px_rgba(0,0,0,0.22)] ring-1 ring-stone-200"
        style={{ width: Math.min(w - 26, 78) }}
      >
        {showNumber && (
          <span className="text-[13px] font-extrabold leading-none text-stone-900">
            {table.number}
          </span>
        )}
        <span className="mt-0.5 w-full truncate text-[8.5px] font-medium leading-tight text-stone-500">
          {shortName}
        </span>
        {showCapacity && (
          <span className="mt-0.5 flex items-center gap-0.5 text-[9px] font-semibold leading-none text-stone-500">
            <Users className="h-2.5 w-2.5" />
            {table.capacity}
          </span>
        )}
      </div>
    </div>
  );
}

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
            "linear-gradient(90deg, #8d8a86, #b9b5af 45%, #8d8a86)" }}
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
                background: ["#d97706", "#16a34a", "#e5e7eb", "#b91c1c", "#2563eb"][i % 5] }}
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
              boxShadow: "0 2px 3px rgba(0,0,0,0.35)" }}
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
        background: "linear-gradient(180deg, #f4dcb4 0%, #dcb582 100%)" }}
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
          "inset 0 0 0 4px rgba(255,255,255,0.55), 0 6px 14px rgba(0,0,0,0.22)" }}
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
            : "linear-gradient(180deg, #3f2610, #8a5a2b 50%, #3f2610)" }}
      />
      {/* greenery */}
      <div
        className="absolute"
        style={{
          inset: vertical ? "4px -7px" : "-7px 4px",
          backgroundImage: leaf,
          backgroundSize: tile,
          backgroundRepeat: vertical ? "repeat-y" : "repeat-x" }}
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
            boxShadow: "0 0 8px 4px rgba(251,191,36,0.65)" }}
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
