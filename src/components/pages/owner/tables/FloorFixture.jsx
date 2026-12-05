import * as React from "react";
import { Button } from "@/components/ui/button";
import { GripHorizontal, RotateCw, X } from "lucide-react";
import { RESIZABLE_FIXTURE_TYPES, FIXTURE_MIN_THICKNESS } from "./tablesConfig";
import FixtureContent from "./FixtureContent";

export default function FloorFixture({ item, mode, onPositionChange, onResize, onRotate, onRemove }) {
  const [dragging, setDragging] = React.useState(false);
  const [resizing, setResizing] = React.useState(false);
  const dragRef = React.useRef({
    startX: 0,
    startY: 0,
    originX: item.posX,
    originY: item.posY,
  });
  const resizeRef = React.useRef({
    startX: 0,
    startY: 0,
    originW: item.width || 160,
    originH: item.height || 64,
  });
  const width = item.width || 160;
  const height = item.height || 64;
  const resizable = RESIZABLE_FIXTURE_TYPES.includes(item.type);

  React.useEffect(() => {
    if (!dragging) return undefined;
    const handlePointerMove = (event) => {
      const canvas = document.querySelector("[data-floor-canvas]");
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const scale = rect.width ? canvas.clientWidth / rect.width : 1;
      const nextX =
        dragRef.current.originX +
        (event.clientX - dragRef.current.startX) / scale;
      const nextY =
        dragRef.current.originY +
        (event.clientY - dragRef.current.startY) / scale;
      const maxX = Math.max(12, canvas.clientWidth - width - 24);
      const maxY = Math.max(12, canvas.clientHeight - height - 24);
      onPositionChange(
        item.id,
        Math.max(12, Math.min(maxX, nextX)),
        Math.max(12, Math.min(maxY, nextY)),
      );
    };
    const handlePointerUp = () => setDragging(false);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp, { once: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [dragging, item.id, onPositionChange, width, height]);

  React.useEffect(() => {
    if (!resizing) return undefined;
    const handlePointerMove = (event) => {
      const canvas = document.querySelector("[data-floor-canvas]");
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const scale = rect.width ? canvas.clientWidth / rect.width : 1;
      const deltaX = (event.clientX - resizeRef.current.startX) / scale;
      const deltaY = (event.clientY - resizeRef.current.startY) / scale;
      const nextW = Math.max(FIXTURE_MIN_THICKNESS, resizeRef.current.originW + deltaX);
      const nextH = Math.max(FIXTURE_MIN_THICKNESS, resizeRef.current.originH + deltaY);
      onResize?.(item.id, Math.round(nextW), Math.round(nextH));
    };
    const handlePointerUp = () => setResizing(false);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp, { once: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [resizing, item.id, onResize]);

  const handlePointerDown = (event) => {
    event.preventDefault();
    event.stopPropagation();
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      originX: item.posX,
      originY: item.posY,
    };
    setDragging(true);
  };

  const handleResizePointerDown = (event) => {
    event.preventDefault();
    event.stopPropagation();
    resizeRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      originW: width,
      originH: height,
    };
    setResizing(true);
  };

  const handleRotate = (event) => {
    event.preventDefault();
    event.stopPropagation();
    // Swap width/height so the long axis flips orientation (vertical <-> horizontal).
    if (onRotate) onRotate(item.id);
    else onResize?.(item.id, height, width);
  };

  return (
    <div
      className={`group absolute touch-none select-none transition ${
        dragging || resizing
          ? "z-40 scale-[1.02]"
          : "z-20 hover:opacity-90"
      } ${mode === "layout" ? (dragging ? "cursor-grabbing" : "cursor-grab") : ""}`}
      style={{ left: item.posX, top: item.posY, width, height }}
      onPointerDown={handlePointerDown}
    >
      <FixtureContent item={item} width={width} height={height} />
      {mode === "layout" && resizable && (
        <Button variant="ghost"
          type="button"
          className="absolute -bottom-1.5 -right-1.5 z-30 flex h-4 w-4 cursor-nwse-resize items-center justify-center rounded-full border border-white bg-slate-700 text-white opacity-0 shadow-sm transition group-hover:opacity-100 dark:border-slate-900 dark:bg-slate-300 dark:text-slate-900"
          onPointerDown={handleResizePointerDown}
          title="Drag to resize"
        >
          <GripHorizontal className="h-2.5 w-2.5 rotate-45" />
        </Button>
      )}
      {mode === "layout" && resizable && (
        <Button variant="ghost"
          type="button"
          className="absolute -top-2 left-1/2 z-30 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border border-white bg-sky-500 text-white opacity-0 shadow-sm transition group-hover:opacity-100 dark:border-slate-900"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={handleRotate}
          title="Rotate 90°"
        >
          <RotateCw className="h-2.5 w-2.5" />
        </Button>
      )}
      {mode === "layout" && onRemove && (
        <Button variant="ghost"
          type="button"
          className="absolute -right-2 -top-2 z-30 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-rose-500 text-white opacity-0 shadow-sm transition group-hover:opacity-100 dark:border-slate-900"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            if (window.confirm(`Remove "${item.label || item.type}" from the floor plan?`)) {
              onRemove(item.id);
            }
          }}
          title="Remove from floor plan"
        >
          <X className="h-3 w-3" />
        </Button>
      )}
    </div>
  );
}
