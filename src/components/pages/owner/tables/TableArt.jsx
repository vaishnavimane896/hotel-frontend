import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlantTop } from "./FloorDecor";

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
