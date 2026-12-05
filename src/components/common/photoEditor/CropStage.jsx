import { Move } from "lucide-react";
import { FRAME } from "./photoEditorConfig";

/** Draggable / zoomable crop frame with the circular avatar guide. */
export function CropStage({
  imgRef,
  imgUrl,
  dispW,
  dispH,
  state,
  totalRotation,
  filterCss,
  dragging,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onWheel,
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
        style={{ width: FRAME, height: FRAME }}
        className={`relative touch-none select-none overflow-hidden rounded-2xl border border-border bg-slate-100 ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {imgUrl && (
          <img
            ref={imgRef}
            src={imgUrl}
            alt="Crop preview"
            draggable={false}
            className="pointer-events-none absolute max-w-none"
            style={{
              left: "50%",
              top: "50%",
              width: dispW,
              height: dispH,
              marginLeft: -dispW / 2,
              marginTop: -dispH / 2,
              filter: filterCss,
              transform: `translate(${state.offset.x}px, ${state.offset.y}px) rotate(${totalRotation}deg) scale(${
                (state.flipX ? -1 : 1) * state.zoom
              }, ${(state.flipY ? -1 : 1) * state.zoom})`,
            }}
          />
        )}
        {/* circular guide: dims everything outside the avatar circle */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at center, transparent ${FRAME / 2 - 1}px, rgba(28,25,23,0.55) ${FRAME / 2}px)`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-white/70 ring-inset" />
      </div>
      <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
        <Move className="h-3 w-3" /> Drag the image to reposition
      </p>
    </div>
  );
}
