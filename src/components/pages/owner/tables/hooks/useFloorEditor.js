import * as React from "react";
import { getErrorMessage } from "@/lib/api";
import { run } from "../tablesUtils";
import {
  nextTableNumber,
  decorPresets,
  tableShapeDefaults,
  TOOLKIT_TABLE_SHAPES,
} from "../tablesConfig";

/** Layout-editing handlers: drag / resize, toolkit drops, adding tables & fixtures. */
export default function useFloorEditor({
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
}) {
  const snapValue = React.useCallback(
    (value) => (settings.snapToGrid ? Math.round(value / 16) * 16 : value),
    [settings.snapToGrid],
  );
  const handlePositionChange = React.useCallback(
    (id, x, y) => queueDraft("tables", id, { posX: snapValue(x), posY: snapValue(y) }),
    [queueDraft, snapValue],
  );
  const handleDecorPositionChange = React.useCallback(
    (id, x, y) => queueDraft("decor", id, { posX: snapValue(x), posY: snapValue(y) }),
    [queueDraft, snapValue],
  );
  const handleRemoveDecorItem = React.useCallback((id) => {
    run(deleteDecor.mutateAsync(id));
  }, [deleteDecor]);
  const handleDecorResize = React.useCallback(
    (id, width, height) => queueDraft("decor", id, { width, height }),
    [queueDraft],
  );
  const handleDecorRotate = React.useCallback((id) => {
    const item = decorItems.find((record) => record.id === id);
    if (item) queueDraft("decor", id, { width: item.height, height: item.width });
  }, [decorItems, queueDraft]);
  const addDecorFixture = React.useCallback(
    async (presetKey, position) => {
      const preset = decorPresets[presetKey];
      if (!preset) return;
      const jitter = (decorItems.length % 5) * 18;
      try {
        await createDecor.mutateAsync({
          type: preset.type || presetKey,
          label: preset.label,
          detail: "Drag to position · click × to remove",
          posX: position?.x ?? 380 + jitter,
          posY: position?.y ?? 220 + jitter,
          width: preset.width,
          height: preset.height,
        });
        setFloorInteractionMode("layout");
      } catch (error) {
        window.alert(getErrorMessage(error));
      }
    },
    [decorItems.length, createDecor, setFloorInteractionMode],
  );

  const addQuickTable = React.useCallback(
    async (shape, position) => {
      const jitter = (tables.length % 6) * 18;
      try {
        const section = await ensureSection(defaultSectionName);
        const created = await createTable.mutateAsync({
          number: nextTableNumber(tables),
          name: `${shape} Table`,
          section,
          capacity: tableShapeDefaults[shape] || settings.defaultCapacity,
          shape,
          status: "Available",
          qrEnabled: settings.defaultQrEnabled,
          posX: position?.x ?? 420 + jitter,
          posY: position?.y ?? 300 + jitter,
        });
        setQuickPanelTableId(created.id);
        setFloorInteractionMode("layout");
      } catch (error) {
        window.alert(getErrorMessage(error));
      }
    },
    [tables, defaultSectionName, settings, createTable, ensureSection, setFloorInteractionMode, setQuickPanelTableId],
  );

  const handleToolkitAdd = React.useCallback(
    (sectionKey, itemKey, position) => {
      if (sectionKey === "tables" || TOOLKIT_TABLE_SHAPES.includes(itemKey)) {
        addQuickTable(itemKey, position);
      } else {
        addDecorFixture(itemKey, position);
      }
    },
    [addQuickTable, addDecorFixture],
  );

  const handleCanvasDragOver = React.useCallback(
    (event) => {
      if (floorInteractionMode !== "layout") return;
      if (!event.dataTransfer?.types?.includes("application/x-toolkit-item"))
        return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "copy";
    },
    [floorInteractionMode],
  );

  const handleCanvasDrop = React.useCallback(
    (event) => {
      if (floorInteractionMode !== "layout") return;
      const raw = event.dataTransfer?.getData("application/x-toolkit-item");
      if (!raw) return;
      event.preventDefault();
      let payload;
      try {
        payload = JSON.parse(raw);
      } catch {
        return;
      }
      const canvas = event.currentTarget;
      const rect = canvas.getBoundingClientRect();
      const rawX = event.clientX - rect.left + canvas.scrollLeft;
      const rawY = event.clientY - rect.top + canvas.scrollTop;
      const snap = (value) =>
        settings.snapToGrid ? Math.round(value / 16) * 16 : value;
      handleToolkitAdd(payload.section, payload.item, {
        x: Math.max(12, snap(rawX - 40)),
        y: Math.max(12, snap(rawY - 30)),
      });
    },
    [floorInteractionMode, settings.snapToGrid, handleToolkitAdd],
  );

  const openNewTableForm = React.useCallback(
    (posX = 96, posY = 96) => {
      setSelectedTable({
        number: nextTableNumber(tables),
        name: "",
        section: defaultSectionName,
        capacity: settings.defaultCapacity,
        shape: settings.defaultShape,
        status: "Available",
        qrEnabled: settings.defaultQrEnabled,
        posX,
        posY,
      });
      setIsEditMode(true);
    },
    [tables, defaultSectionName, settings, setIsEditMode, setSelectedTable],
  );

  const handleCanvasDoubleClick = (event) => {
    if (floorInteractionMode !== "service") return; // avoid conflicting with drag mode
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const rawX = event.clientX - rect.left + canvas.scrollLeft;
    const rawY = event.clientY - rect.top + canvas.scrollTop;
    // offset so the click point lands near the table's center, not its corner
    const snap = (value) =>
      settings.snapToGrid ? Math.round(value / 16) * 16 : value;
    openNewTableForm(
      Math.max(12, snap(rawX - 40)),
      Math.max(12, snap(rawY - 40)),
    );
  };

  return {
    handlePositionChange,
    handleDecorPositionChange,
    handleRemoveDecorItem,
    handleDecorResize,
    handleDecorRotate,
    handleToolkitAdd,
    handleCanvasDragOver,
    handleCanvasDrop,
    handleCanvasDoubleClick,
    openNewTableForm,
  };
}
