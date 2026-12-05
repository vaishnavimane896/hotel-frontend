import { Button } from "@/components/ui/button";
import { Settings, LayoutGrid, MousePointer2, Move, Trash2 } from "lucide-react";

export default function FloorToolbar({
  floorInteractionMode,
  setFloorInteractionMode,
  isToolkitOpen,
  onToggleToolkit,
  tableCount,
  onClearTables,
  onOpenSettings,
}) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex rounded-lg border border-border bg-card p-0.5 dark:border-slate-700 dark:bg-slate-900">
        <Button
          variant={
            floorInteractionMode === "service" ? "secondary" : "ghost"
          }
          size="sm"
          className="h-7 rounded-md px-2.5 text-[10px]"
          onClick={() => setFloorInteractionMode("service")}
        >
          <MousePointer2 className="mr-1 h-3 w-3" />
          Service mode
        </Button>
        <Button
          variant={
            floorInteractionMode === "layout" ? "secondary" : "ghost"
          }
          size="sm"
          className="h-7 rounded-md px-2.5 text-[10px]"
          onClick={() => setFloorInteractionMode("layout")}
        >
          <Move className="mr-1 h-3 w-3" />
          Edit layout
        </Button>
      </div>
      {floorInteractionMode === "layout" && (
        <Button
          variant="outline"
          size="sm"
          className="h-8 rounded-lg text-[10px]"
          onClick={onToggleToolkit}
        >
          <LayoutGrid className="mr-1 h-3 w-3" />
          {isToolkitOpen ? "Hide toolkit" : "Show toolkit"}
        </Button>
      )}
      {floorInteractionMode === "layout" && (
        <Button
          variant="outline"
          size="sm"
          disabled={tableCount === 0}
          className="h-8 rounded-lg border-rose-200 text-[10px] text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:border-rose-900"
          onClick={onClearTables}
        >
          <Trash2 className="mr-1 h-3 w-3" />
          Remove all tables
        </Button>
      )}
      <Button
        variant="outline"
        size="sm"
        className="h-8 rounded-lg text-[10px]"
        onClick={onOpenSettings}
      >
        <Settings className="mr-1 h-3 w-3" />
        Settings
      </Button>
    </div>
  );
}
