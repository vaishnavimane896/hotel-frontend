import { calculateStatus } from "@/components/pages/owner/inventory/inventoryConfig";

export default function useInventoryActions({ items, setHistory, setItems, setSelectedItem }) {
  const handleSaveItem = (itemData) => {
    const sku = String(itemData.sku || "").trim().toLowerCase();
    const duplicateSku = sku && items.some((item) => item.id !== itemData.id && String(item.sku || "").trim().toLowerCase() === sku);
    if (duplicateSku) return "This SKU is already assigned to another inventory item.";
    if (!String(itemData.name || "").trim()) return "Item name is required.";
    if (Number(itemData.stock) < 0 || Number(itemData.reorderLevel) < 0 || Number(itemData.costPerUnit) < 0) return "Stock, reorder level, and unit cost must be zero or greater.";
    const stock = Math.max(0, Number(itemData.stock) || 0);
    const reorderLevel = Math.max(0, Number(itemData.reorderLevel) || 0);
    const status = calculateStatus(stock, reorderLevel);
    const updatedData = { ...itemData, stock, reorderLevel, costPerUnit: Math.max(0, Number(itemData.costPerUnit) || 0), status, lastUpdated: new Date().toISOString() };
    if (itemData.id) {
      setItems((prev) => prev.map((i) => (i.id === itemData.id ? updatedData : i)));
    } else {
      setItems((prev) => [{ ...updatedData, id: `INV-${Date.now()}` }, ...prev]);
    }
    return true;
  };

  const handleStockAdjustment = ({ itemId, adjType, quantity, reason, supplier, notes }) => {
    const amount = Number(quantity);
    if (!Number.isFinite(amount) || amount < 0 || (adjType !== "Correction" && amount === 0)) return "Enter a valid quantity greater than zero.";
    const item = items.find((record) => record.id === itemId);
    if (!item) return "Select a valid inventory item.";
    const newStock = adjType === "Add Stock" ? item.stock + amount
      : adjType === "Remove Stock" ? item.stock - amount
      : amount;
    if (newStock < 0) return `Cannot remove more than the available ${item.stock} ${item.unit}.`;
    const now = new Date();
    const nextStock = Number(newStock.toFixed(3));
    setItems((prev) => prev.map((record) => record.id !== itemId ? record : {
      ...record, stock: nextStock, status: calculateStatus(nextStock, record.reorderLevel), lastUpdated: now.toISOString(),
      ...(supplier ? { supplier } : {}),
    }));
    const change = adjType === "Correction" ? `${item.stock} → ${nextStock} ${item.unit}`
      : `${adjType === "Add Stock" ? "+" : "−"}${amount} ${item.unit}`;
    setHistory((previous) => [{
      id: `h-${now.getTime()}`, itemId, time: now.toLocaleString("en-IN"), item: item.name, change,
      type: reason, notes: notes || "", user: "Owner",
    }, ...previous]);
    return true;
  };

  const handleDeleteItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setSelectedItem(null);
  };

  return { handleSaveItem, handleStockAdjustment, handleDeleteItem };
}
