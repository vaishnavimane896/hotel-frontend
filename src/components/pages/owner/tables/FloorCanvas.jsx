import { Button } from "@/components/ui/button";
import { Plus, MapPin } from "lucide-react";
import { FLOOR_TILE_STYLE, FloorFrameDecor } from "./FloorDecor";
import FloorFixture from "./FloorFixture";
import FloorTable from "./FloorTable";

/** The scrollable floor surface: fixtures, tables, empty state and the canvas hint row. */
export default function FloorCanvas({
  tables,
  decorItems,
  filteredTables,
  activeSection,
  settings,
  floorInteractionMode,
  quickPanelTableId,
  setQuickPanelTableId,
  openNewTableForm,
  editor,
  actions,
}) {
  const {
    handlePositionChange,
    handleDecorPositionChange,
    handleDecorResize,
    handleDecorRotate,
    handleRemoveDecorItem,
    handleCanvasDoubleClick,
    handleCanvasDragOver,
    handleCanvasDrop,
  } = editor;
  const { handleDeleteTable, handleStatusCycle } = actions;

  return (
    <div className="relative min-w-0 flex-1">
    <div
      data-floor-canvas
      className="relative min-h-[520px] w-full overflow-auto rounded-[28px] border-[7px] border-slate-900 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.55),inset_0_0_0_2px_rgba(255,255,255,0.08)] dark:border-slate-950"
      style={FLOOR_TILE_STYLE(settings.showGrid)}
      onDoubleClick={handleCanvasDoubleClick}
      onDragOver={handleCanvasDragOver}
      onDrop={handleCanvasDrop}
    >
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_50px_rgba(60,40,10,0.22)]" />
      <div className="relative mx-auto h-[520px] min-w-[980px] max-w-[1180px] p-4">
        <FloorFrameDecor />

        {settings.showDecor &&
          decorItems.map((item) => (
            <FloorFixture
              key={item.id}
              item={item}
              mode={floorInteractionMode}
              onPositionChange={handleDecorPositionChange}
              onResize={handleDecorResize}
              onRotate={handleDecorRotate}
              onRemove={handleRemoveDecorItem}
            />
          ))}

        {filteredTables.map((table) => (
          <FloorTable
            key={table.id}
            table={table}
            mode={floorInteractionMode}
            active={table.id === quickPanelTableId}
            onQuickSelect={(value) => setQuickPanelTableId(value.id)}
            onPositionChange={handlePositionChange}
            onRemove={handleDeleteTable}
            onStatusCycle={handleStatusCycle}
            showNumber={settings.showTableNumber}
            showCapacity={settings.showCapacity}
          />
        ))}

        {filteredTables.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="mx-6 w-full max-w-sm rounded-2xl border border-dashed border-primary-300 bg-white/95 p-8 text-center shadow-sm dark:border-primary-800 dark:bg-slate-900/95">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-600">
                <MapPin className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-bold">
                {tables.length === 0
                  ? "No tables yet"
                  : activeSection && activeSection.id !== "all"
                    ? `Set up ${activeSection.name}`
                    : "No tables match this view"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {tables.length === 0
                  ? "Add your first table to start building the floor plan."
                  : activeSection && activeSection.id !== "all"
                    ? "This area is ready for its first table. Add one to start building the floor plan."
                    : "Try another area or status filter."}
              </p>
              {activeSection && (
                <Button
                  type="button"
                  className="mt-5 h-9 rounded-xl bg-primary-500 px-4 text-xs font-semibold text-white shadow-sm hover:bg-primary-600"
                  onClick={() => openNewTableForm()}
                >
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                  Add first table
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
      <span className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        North entrance
      </span>
      <span className="normal-case tracking-normal">
        {floorInteractionMode === "layout"
          ? "Drag tables or fixtures to rearrange"
          : "Tap a table to manage it · Double-click empty space to add a table"}
      </span>
    </div>
    </div>
  );
}
