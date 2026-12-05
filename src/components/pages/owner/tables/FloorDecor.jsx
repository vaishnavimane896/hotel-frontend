import * as React from "react";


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
    : "auto, auto, auto",
});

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
                "repeating-linear-gradient(180deg, transparent 0 58px, rgba(30,41,59,0.55) 58px 60px)",
            }}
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
              "repeating-linear-gradient(90deg, transparent 0 148px, rgba(30,41,59,0.55) 148px 150px)",
          }}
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
