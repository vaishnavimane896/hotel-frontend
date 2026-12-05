import * as React from "react";
import { getErrorMessage } from "@/lib/api";
import { run } from "../tablesUtils";
import { TABLE_FIELDS } from "../tablesConfig";

/** Table / section CRUD handlers for the owner floor-plan page. */
export default function useTableActions({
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
}) {
  // Tables need a section; create the first one on demand when the owner has none yet.
  const ensureSection = React.useCallback(async (name) => {
    if (name && realSections.some((section) => section.name === name)) return name;
    if (!name && realSections[0]) return realSections[0].name;
    const created = await createSection.mutateAsync({ name: name || "Main Dining", description: "New seating area" });
    return created.name;
  }, [realSections, createSection]);
  const handleSaveTable = async (tableData) => {
    const duplicate = tables.find((table) => table.id !== tableData.id && String(table.number).toLowerCase() === String(tableData.number).toLowerCase());
    if (duplicate) {
      window.alert(`Table number ${tableData.number} is already in use.`);
      return;
    }
    const payload = Object.fromEntries(
      TABLE_FIELDS.filter((key) => tableData[key] !== undefined && tableData[key] !== null).map((key) => [key, tableData[key]]),
    );
    if (tableData.id) {
      await run(updateTable.mutateAsync({ id: tableData.id, ...payload }));
    } else {
      try {
        payload.section = await ensureSection(payload.section);
      } catch (error) {
        window.alert(getErrorMessage(error));
        return;
      }
      await run(createTable.mutateAsync(payload));
    }
  };
  const handleStatusChange = (id, status) => {
    const liveTable = tables.find((table) => table.id === id);
    if (liveTable?.activeOrderId && status !== "Occupied") {
      window.alert("Complete or cancel the active order before changing this table's status.");
      return;
    }
    run(setTableStatus.mutateAsync({ id, status }));
  };
  const handleStatusCycle = React.useCallback((id) => {
    const table = tables.find((record) => record.id === id);
    if (!table) return;
    if (table.activeOrderId) {
      window.alert("Complete or cancel the active order before changing this table's status.");
      return;
    }
    const statuses = ["Available", "Occupied", "Reserved", "Cleaning", "Out of Service"];
    const nextStatus = statuses[(statuses.indexOf(table.status) + 1) % statuses.length];
    run(setTableStatus.mutateAsync({ id, status: nextStatus }));
  }, [tables, setTableStatus]);
  const handleDeleteTable = (id) => {
    const table = tables.find((record) => record.id === id);
    if (table?.status === "Occupied" || table?.activeOrderId) {
      window.alert("Complete or cancel the active order before removing this table.");
      return;
    }
    run(deleteTable.mutateAsync(id));
  };
  const [clearConfirm, setClearConfirm] = React.useState(null); // "tables" | "decor" | "all" | null
  const handleClearConfirmed = async () => {
    const scope = clearConfirm;
    setClearConfirm(null);
    if (scope === "tables" || scope === "all") {
      setSelectedTable(null);
      setQuickPanelTableId(null);
      await run(clearFloor.mutateAsync(scope));
    }
  };
  const handleAddSection = async (name) => {
    const created = await run(createSection.mutateAsync({ name, description: "New seating area" }));
    if (!created) return;
    setSelectedSection(created.id);
    setSelectedStatusFilter("ALL");
    setActiveView("floorplan");
  };

  return {
    ensureSection,
    handleSaveTable,
    handleStatusChange,
    handleStatusCycle,
    handleDeleteTable,
    clearConfirm,
    setClearConfirm,
    handleClearConfirmed,
    handleAddSection,
  };
}
