import * as React from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { statusConfig } from "./tablesConfig";
import { getTableGeometry, TableArt, StatusPillCard } from "./TableArt";

export default function FloorTable({
  table,
  mode,
  active,
  onQuickSelect,
  onPositionChange,
  onRemove,
  onStatusCycle,
  showNumber = true,
  showCapacity = true,
}) {
  const cfg = statusConfig[table.status] || statusConfig.Available;
  const geo = getTableGeometry(table);
  const [dragging, setDragging] = React.useState(false);
  const dragRef = React.useRef({
    startX: 0,
    startY: 0,
    originX: table.posX,
    originY: table.posY,
  });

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
      const maxX = Math.max(24, canvas.clientWidth - geo.w - 40);
      const maxY = Math.max(24, canvas.clientHeight - geo.h - 40);
      onPositionChange(
        table.id,
        Math.max(24, Math.min(maxX, nextX)),
        Math.max(24, Math.min(maxY, nextY)),
      );
    };
    const handlePointerUp = () => setDragging(false);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp, { once: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [dragging, geo.w, geo.h, onPositionChange, table.id]);

  const handlePointerDown = (event) => {
    if (mode !== "layout") return;
    event.preventDefault();
    event.stopPropagation();
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      originX: table.posX,
      originY: table.posY,
    };
    setDragging(true);
  };

  return (
    <div
      className={`absolute touch-none ${dragging ? "z-40" : "z-10"}`}
      style={{ left: table.posX, top: table.posY, width: geo.w, height: geo.h }}
    >
      <div
        className={`group relative h-full w-full ${
          mode === "layout"
            ? dragging
              ? "cursor-grabbing"
              : "cursor-grab"
            : "cursor-pointer transition hover:-translate-y-0.5"
        }`}
        onPointerDown={handlePointerDown}
        onClick={() => onQuickSelect(table)}
      >
        {mode === "layout" && onRemove && (
          <Button variant="ghost"
            type="button"
            className="absolute -right-3 -top-3 z-30 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-rose-500 text-white opacity-0 shadow-sm transition group-hover:opacity-100 dark:border-slate-900"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              if (window.confirm(`Remove table ${table.number} from the floor plan?`)) {
                onRemove(table.id);
              }
            }}
            title="Remove table"
          >
            <X className="h-3 w-3" />
          </Button>
        )}

        <TableArt
          table={table}
          geo={geo}
          showNumber={showNumber}
          showCapacity={showCapacity}
          active={active}
          dragging={dragging}
        />

        {table.capacity > 0 && (
          <StatusPillCard
            status={table.status}
            dotClass={cfg.dot}
            onClick={(event) => {
              event.stopPropagation();
              onStatusCycle?.(table.id);
            }}
            className="absolute left-1/2 top-full z-20 -translate-x-1/2 -translate-y-[55%]"
          />
        )}
      </div>
    </div>
  );
}
