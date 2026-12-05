import * as React from "react";
import { Button } from "@/components/ui/button";
import { initialSections } from "@/data/tablesData";
import { getErrorMessage } from "@/lib/api";
import {
  useFloor,
  useCreateTable,
  useUpdateTable,
  useSetTableStatus,
  useDeleteTable,
  useClearFloor,
  useCreateSection,
  useCreateDecor,
  useUpdateDecor,
  useDeleteDecor,
  useSaveTablePositions,
  useSaveTableLayoutSettings,
} from "@/api/tablesApi";
import { ConfirmModal } from "@/components/common/ConfirmModal";
import TableDetailsSheet from "@/components/pages/owner/tables/TableDetailsSheet";
import FloorPlanSettingsModal from "@/components/pages/owner/tables/FloorPlanSettingsModal";
import AddSectionModal from "@/components/pages/owner/tables/AddSectionModal";
import TablesHero from "@/components/pages/owner/tables/TablesHero";
import TablesStatsRow from "@/components/pages/owner/tables/TablesStatsRow";
import AreasBar from "@/components/pages/owner/tables/AreasBar";
import StatusFilterBar from "@/components/pages/owner/tables/StatusFilterBar";
import FloorPlanView from "@/components/pages/owner/tables/FloorPlanView";
import TableDirectoryView from "@/components/pages/owner/tables/TableDirectoryView";
import { DEFAULT_SETTINGS } from "@/components/pages/owner/tables/tablesConfig";
import useFloorDrafts from "@/components/pages/owner/tables/hooks/useFloorDrafts";
import useTableActions from "@/components/pages/owner/tables/hooks/useTableActions";
import useFloorEditor from "@/components/pages/owner/tables/hooks/useFloorEditor";
import useDebouncedValue from "@/hooks/useDebouncedValue";

export default function TablesPage() {
  const floor = useFloor();
  const createTable = useCreateTable();
  const updateTable = useUpdateTable();
  const setTableStatus = useSetTableStatus();
  const deleteTable = useDeleteTable();
  const clearFloor = useClearFloor();
  const createSection = useCreateSection();
  const createDecor = useCreateDecor();
  const updateDecor = useUpdateDecor();
  const deleteDecor = useDeleteDecor();
  const savePositions = useSaveTablePositions();
  const saveSettings = useSaveTableLayoutSettings();


  // Drag / resize edits are shown instantly and saved to the server shortly after.
  const { drafts, queueDraft } = useFloorDrafts({ savePositions, updateDecor });

  const serverFloor = floor.data;
  const sections = serverFloor?.sections?.length ? serverFloor.sections : initialSections;
  const realSections = React.useMemo(() => sections.filter((section) => section.id !== "all"), [sections]);
  const settings = serverFloor?.settings || DEFAULT_SETTINGS;
  const setSettings = (next) => saveSettings.mutate(next, { onError: (error) => window.alert(getErrorMessage(error)) });
  const tables = React.useMemo(
    () => (serverFloor?.tables || []).map((table) => ({ ...table, ...drafts.tables[table.id] })),
    [serverFloor, drafts],
  );
  const decorItems = React.useMemo(
    () => (serverFloor?.decor || []).map((item) => ({ ...item, ...drafts.decor[item.id] })),
    [serverFloor, drafts],
  );

  const [activeView, setActiveView] = React.useState("floorplan");
  const [selectedSection, setSelectedSection] = React.useState("all");
  const [searchTerm, setSearchTerm] = React.useState("");
  const debouncedSearchTerm = useDebouncedValue(searchTerm);
  const [selectedStatusFilter, setSelectedStatusFilter] = React.useState("ALL");
  const [floorInteractionMode, setFloorInteractionMode] =
    React.useState("service");
  const [selectedTable, setSelectedTable] = React.useState(null);
  const [quickPanelTableId, setQuickPanelTableId] = React.useState(null);
  const [isEditMode, setIsEditMode] = React.useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);
  const [isAddSectionOpen, setIsAddSectionOpen] = React.useState(false);
  const [isToolkitOpen, setIsToolkitOpen] = React.useState(true);

  const activeSection = sections.find(
    (section) => section.id === selectedSection,
  );
  const defaultSectionName = activeSection && activeSection.id !== "all" ? activeSection.name : realSections[0]?.name || "";
  const filteredTables = React.useMemo(
    () =>
      tables.filter(
        (table) =>
          (selectedSection === "all" ||
            table.section === activeSection?.name) &&
          (!debouncedSearchTerm ||
            `${table.number} ${table.name} ${table.section}`
              .toLowerCase()
              .includes(debouncedSearchTerm.toLowerCase())) &&
          (selectedStatusFilter === "ALL" ||
            table.status === selectedStatusFilter),
      ),
    [tables, selectedSection, activeSection, debouncedSearchTerm, selectedStatusFilter],
  );
  const quickTable =
    tables.find((table) => table.id === quickPanelTableId) || null;


  React.useEffect(() => {
    const canvas = document.querySelector("[data-floor-canvas]");
    if (!canvas) return;
    const raf = requestAnimationFrame(() => {
      if (!quickTable) {
        canvas.scrollTo({ left: 0, top: 0, behavior: "smooth" });
        return;
      }
      const padding = 24;
      const cardWidth = quickTable.shape === "Rectangle" ? 144 : 96;
      const targetLeft = Math.max(
        0,
        quickTable.posX + padding + cardWidth / 2 - canvas.clientWidth / 2,
      );
      const targetTop = Math.max(
        0,
        quickTable.posY + padding + 48 - canvas.clientHeight / 2,
      );
      canvas.scrollTo({ left: targetLeft, top: targetTop, behavior: "smooth" });
    });
    return () => cancelAnimationFrame(raf);
  }, [quickTable]);


  const actions = useTableActions({
    tables,
    realSections,
    createSection,
    createTable,
    updateTable,
    setTableStatus,
    deleteTable,
    clearFloor,
    setSelectedTable,
    setQuickPanelTableId,
    setSelectedSection,
    setSelectedStatusFilter,
    setActiveView,
  });
  const { ensureSection, handleSaveTable, handleDeleteTable, clearConfirm, setClearConfirm, handleClearConfirmed, handleAddSection } = actions;

  const editor = useFloorEditor({
    tables,
    decorItems,
    settings,
    defaultSectionName,
    ensureSection,
    createTable,
    createDecor,
    deleteDecor,
    queueDraft,
    floorInteractionMode,
    setFloorInteractionMode,
    setQuickPanelTableId,
    setSelectedTable,
    setIsEditMode,
  });

  return (
    <div className="sec-scope space-y-5 pb-8">
      {floor.isError && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300">
          <span>{getErrorMessage(floor.error, "Could not load the floor plan.")}</span>
          <Button type="button" size="sm" variant="outline" onClick={() => floor.refetch()}>Retry</Button>
        </div>
      )}
      {floor.isLoading && <p className="text-sm text-muted-foreground">Loading floor plan…</p>}
      <TablesHero
        activeView={activeView}
        setActiveView={setActiveView}
        onAddTable={() => editor.openNewTableForm()}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <TablesStatsRow tables={tables} />

      <AreasBar
        sections={sections}
        tables={tables}
        selectedSection={selectedSection}
        onSelectSection={(id) => {
          setSelectedSection(id);
          setSelectedStatusFilter("ALL");
        }}
        onAddArea={() => setIsAddSectionOpen(true)}
      />

      <StatusFilterBar
        selectedStatusFilter={selectedStatusFilter}
        onChange={setSelectedStatusFilter}
      />

      {activeView === "floorplan" ? (
        <FloorPlanView
          tables={tables}
          decorItems={decorItems}
          filteredTables={filteredTables}
          activeSection={activeSection}
          settings={settings}
          floorInteractionMode={floorInteractionMode}
          setFloorInteractionMode={setFloorInteractionMode}
          isToolkitOpen={isToolkitOpen}
          setIsToolkitOpen={setIsToolkitOpen}
          setClearConfirm={setClearConfirm}
          setIsSettingsOpen={setIsSettingsOpen}
          quickTable={quickTable}
          quickPanelTableId={quickPanelTableId}
          setQuickPanelTableId={setQuickPanelTableId}
          setSelectedTable={setSelectedTable}
          setIsEditMode={setIsEditMode}
          selectedStatusFilter={selectedStatusFilter}
          setSelectedStatusFilter={setSelectedStatusFilter}
          editor={editor}
          actions={actions}
        />
      ) : (
        <TableDirectoryView
          filteredTables={filteredTables}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedStatusFilter={selectedStatusFilter}
          setSelectedStatusFilter={setSelectedStatusFilter}
          onViewTable={(table) => {
            setSelectedTable(table);
            setIsEditMode(false);
          }}
        />
      )}

      <TableDetailsSheet
        table={selectedTable}
        open={Boolean(selectedTable)}
        onClose={() => setSelectedTable(null)}
        onSave={handleSaveTable}
        onDelete={handleDeleteTable}
        sections={sections}
        isEditMode={isEditMode}
        setIsEditMode={setIsEditMode}
      />
      <ConfirmModal
        open={Boolean(clearConfirm)}
        onOpenChange={(value) => !value && setClearConfirm(null)}
        title={
          clearConfirm === "all"
            ? "Clear entire floor plan?"
            : "Remove all tables?"
        }
        description={
          clearConfirm === "all"
            ? `All ${tables.length} tables and ${decorItems.length} walls, doors, fixtures and zones will be removed at once. This cannot be undone.`
            : `All ${tables.length} tables will be removed from the floor plan in one go. This cannot be undone.`
        }
        confirmText="Yes, remove all"
        onConfirm={handleClearConfirmed}
      />
      <FloorPlanSettingsModal
        open={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSaveSettings={setSettings}
      />
      <AddSectionModal
        open={isAddSectionOpen}
        onClose={() => setIsAddSectionOpen(false)}
        onAddSection={handleAddSection}
        existingNames={sections.map((section) => section.name)}
      />
    </div>
  );
}
