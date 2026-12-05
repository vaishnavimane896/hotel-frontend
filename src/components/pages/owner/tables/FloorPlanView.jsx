import { AnimatePresence, motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import DesignCard from "@/components/common/DesignCard";
import ArchitectureToolkit from "./ArchitectureToolkit";
import FloorToolbar from "./FloorToolbar";
import FloorCanvas from "./FloorCanvas";
import FloorLegend from "./FloorLegend";
import TableQuickPanel from "./TableQuickPanel";

/** Floor-plan card: toolbar, architecture toolkit, canvas, quick panel and status legend. */
export default function FloorPlanView({
  tables,
  decorItems,
  filteredTables,
  activeSection,
  settings,
  floorInteractionMode,
  setFloorInteractionMode,
  isToolkitOpen,
  setIsToolkitOpen,
  setClearConfirm,
  setIsSettingsOpen,
  quickTable,
  quickPanelTableId,
  setQuickPanelTableId,
  setSelectedTable,
  setIsEditMode,
  selectedStatusFilter,
  setSelectedStatusFilter,
  editor,
  actions,
}) {
  const { handleToolkitAdd, openNewTableForm } = editor;
  const { handleStatusChange, handleDeleteTable } = actions;

  return (
    <DesignCard
      index
      art={null}
      padded={false}
      className="!rounded-3xl"
      title={
        <span className="flex flex-wrap items-center gap-2">
          {activeSection?.name || "All areas"}
          <Badge variant="secondary" className="rounded-full text-[10px]">
            {filteredTables.length} visible
          </Badge>
        </span>
      }
      desc={activeSection?.description || "A simplified view of the entire restaurant"}
      right={
        <FloorToolbar
          floorInteractionMode={floorInteractionMode}
          setFloorInteractionMode={setFloorInteractionMode}
          isToolkitOpen={isToolkitOpen}
          onToggleToolkit={() => setIsToolkitOpen((value) => !value)}
          tableCount={tables.length}
          onClearTables={() => setClearConfirm("tables")}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
      }
    >
      <div className="border-t border-primary-100/70">
        <div className="relative flex flex-col gap-4 bg-gradient-to-b from-slate-200/70 via-slate-100/60 to-slate-200/70 p-3 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 md:flex-row md:p-5">
          {floorInteractionMode === "layout" && (
            <ArchitectureToolkit
              open={isToolkitOpen}
              onToggle={() => setIsToolkitOpen((value) => !value)}
              onAdd={handleToolkitAdd}
              tableCount={tables.length}
              decorCount={decorItems.length}
              onClearTables={() => setClearConfirm("tables")}
              onClearAll={() => setClearConfirm("all")}
            />
          )}
          <FloorCanvas
            tables={tables}
            decorItems={decorItems}
            filteredTables={filteredTables}
            activeSection={activeSection}
            settings={settings}
            floorInteractionMode={floorInteractionMode}
            quickPanelTableId={quickPanelTableId}
            setQuickPanelTableId={setQuickPanelTableId}
            openNewTableForm={openNewTableForm}
            editor={editor}
            actions={actions}
          />

        <AnimatePresence>
          {quickTable && (
            <motion.div
              key="quick-panel"
              initial={{ x: 24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 24, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="absolute right-0 top-0 z-30 hidden h-full w-72 overflow-hidden border-l border-slate-200/80 bg-card shadow-xl dark:border-slate-800 dark:bg-slate-900 lg:block"
            >
              <TableQuickPanel
                table={quickTable}
                onStatusChange={handleStatusChange}
                onSelect={(value) => {
                  setSelectedTable(value);
                  setIsEditMode(false);
                }}
                onEdit={(value) => {
                  setSelectedTable(value);
                  setIsEditMode(true);
                }}
                onClose={() => setQuickPanelTableId(null)}
                onRemove={handleDeleteTable}
              />
            </motion.div>
          )}
        </AnimatePresence>
        </div>
        <FloorLegend
          tables={tables}
          selectedStatusFilter={selectedStatusFilter}
          setSelectedStatusFilter={setSelectedStatusFilter}
          floorInteractionMode={floorInteractionMode}
        />
      </div>
    </DesignCard>
  );
}
