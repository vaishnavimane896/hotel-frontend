import { useMemo } from "react";
import { motion } from "motion/react";
import {
  Boxes,
  ChevronDown,
  LayoutGrid,
  Package,
  Plus,
  Sliders } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FilterSelect } from "@/components/common/DesignForm";
import { IconToggle, ToolbarCard } from "@/components/common/Toolbar";
import ScrollableTabNav from "@/components/common/ScrollableTabNav";
import {
  initialCategories,
  initialInventory,
  initialStockHistory,
  initialStorageLocations,
  initialSuppliers } from "@/data/inventoryData";
import HeroBanner, { heroPrimaryBtn, heroPrimaryStyle, heroSecondaryBtn } from "@/components/common/HeroBanner";
import InventoryDetailsSheet from "@/components/pages/owner/inventory/InventoryDetailsSheet";
import AddEditItemModal from "@/components/pages/owner/inventory/AddEditItemModal";
import StockAdjustmentModal from "@/components/pages/owner/inventory/StockAdjustmentModal";
import { usePersistentCollection } from "@/lib/usePersistentCollection";
import { CATEGORY_ICONS } from "@/components/pages/owner/inventory/inventoryConfig";
import useInventoryView from "@/components/pages/owner/inventory/hooks/useInventoryView";
import useInventoryActions from "@/components/pages/owner/inventory/hooks/useInventoryActions";
import InventoryStatCards from "@/components/pages/owner/inventory/InventoryStatCards";
import InventoryAlertBanner from "@/components/pages/owner/inventory/InventoryAlertBanner";
import InventoryItemCards from "@/components/pages/owner/inventory/InventoryItemCards";

export default function InventoryModule() {
  const [items, setItems] = usePersistentCollection("inventory", initialInventory);
  const [, setHistory] = usePersistentCollection("stock-history", initialStockHistory);

  const {
    selectedCategory,
    setSelectedCategory,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    supplierFilter,
    setSupplierFilter,
    sortBy,
    setSortBy,
    selectedItem,
    setSelectedItem,
    itemToEdit,
    setItemToEdit,
    isAddEditOpen,
    setIsAddEditOpen,
    isAdjModalOpen,
    setIsAdjModalOpen,
    adjTargetItem,
    setAdjTargetItem,
    metrics,
    filteredItems } = useInventoryView({ items });

  // Defaults + every supplier / location already used by an item (so custom ones never disappear from the dropdowns).
  const supplierOptions = useMemo(() => [...new Set([...initialSuppliers, ...items.map((i) => i.supplier).filter(Boolean)])], [items]);
  const locationOptions = useMemo(() => [...new Set([...initialStorageLocations, ...items.map((i) => i.storageLocation).filter(Boolean)])], [items]);

  const { handleSaveItem, handleStockAdjustment, handleDeleteItem } = useInventoryActions({ items, setHistory, setItems, setSelectedItem });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 sm:p-5 space-y-5 max-w-[1500px] mx-auto"
    >
      {/* ── Hero Banner ── */}
      <HeroBanner
        eyebrow="INVENTORY MANAGEMENT"
        title="Keep Your Kitchen Always Ready"
        subtitle="Manage ingredients, track stock levels, suppliers, and inventory movements in one place."
        image="https://images.unsplash.com/photo-1590779033100-9f60a05a013d?w=900&q=80"
        imagePosition="center 40%"
        actions={
          <>
            <Button
              onClick={() => { setItemToEdit(null); setIsAddEditOpen(true); }}
              className={heroPrimaryBtn}
              style={heroPrimaryStyle}
            >
              <Plus className="h-4 w-4" /> Add Item <ChevronDown className="h-3.5 w-3.5" />
            </Button>
            <Button
              onClick={() => { setAdjTargetItem(null); setIsAdjModalOpen(true); }}
              variant="outline"
              className={heroSecondaryBtn}
            >
              <Sliders className="h-3.5 w-3.5" /> Stock Adjustment
            </Button>
          </>
        }
      />

      {/* ── Metrics ── */}
      <InventoryStatCards metrics={metrics} />

      {/* ── Reorder Needed Alert ── */}
      {(metrics.lowStock > 0 || metrics.outOfStock > 0) && (
        <InventoryAlertBanner
          items={items}
          metrics={metrics}
          setAdjTargetItem={setAdjTargetItem}
          setIsAdjModalOpen={setIsAdjModalOpen}
          setSelectedItem={setSelectedItem}
       />
      )}

      {/* ── Category Tabs ── */}
      <ScrollableTabNav
        activeTab={selectedCategory}
        onChange={setSelectedCategory}
        tabs={[
          { id: "all", name: "All Items", count: items.length },
          ...initialCategories
            .filter((c) => c.id !== "all")
            .map((c) => ({ ...c, count: items.filter((i) => i.category.toLowerCase() === c.name.toLowerCase()).length })),
        ].map((cat) => ({
          id: cat.id,
          label: `${cat.name} (${cat.count})`,
          icon: CATEGORY_ICONS[cat.id] || Package }))}
      />

      {/* ── Search & Filter Bar ── */}
      <ToolbarCard search={searchTerm} onSearch={setSearchTerm} placeholder="Search item, SKU, supplier, or description...">
        <FilterSelect
          value={statusFilter}
          onChange={setStatusFilter}
          className="h-10"
          options={[
            { value: "ALL", label: "All Status" },
            { value: "In Stock", label: "In Stock" },
            { value: "Low Stock", label: "Low Stock" },
            { value: "Out of Stock", label: "Out of Stock" },
          ]}
        />
        <FilterSelect
          value={supplierFilter}
          onChange={setSupplierFilter}
          className="h-10"
          options={[{ value: "ALL", label: "All Suppliers" }, ...supplierOptions.map((sp) => ({ value: sp, label: sp }))]}
        />
        <FilterSelect
          value={sortBy}
          onChange={setSortBy}
          className="h-10"
          options={[
            { value: "name", label: "Name (A - Z)" },
            { value: "stock", label: "Stock Level" },
            { value: "value", label: "Total Value" },
          ]}
        />
        <IconToggle
          value="grid"
          onChange={() => {}}
          options={[{ id: "grid", icon: LayoutGrid, label: "Grid view" }]}
        />
      </ToolbarCard>

      {/* ── Inventory Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <InventoryItemCards
          filteredItems={filteredItems}
          setAdjTargetItem={setAdjTargetItem}
          setIsAddEditOpen={setIsAddEditOpen}
          setIsAdjModalOpen={setIsAdjModalOpen}
          setItemToEdit={setItemToEdit}
          setSelectedItem={setSelectedItem}
       />
      </div>

      {filteredItems.length === 0 && (
        <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-primary-200 bg-primary-50/30 py-20 text-slate-400">
          <Boxes className="h-10 w-10" />
          <p className="text-sm font-semibold">No inventory items match your filters</p>
        </div>
      )}

      {/* Modals */}
      <InventoryDetailsSheet
        item={selectedItem}
        open={Boolean(selectedItem)}
        onClose={() => setSelectedItem(null)}
        onEdit={(item) => { setItemToEdit(item); setIsAddEditOpen(true); }}
        onAdjustStock={(item) => { setAdjTargetItem(item); setIsAdjModalOpen(true); }}
        onDelete={handleDeleteItem}
      />
      <AddEditItemModal
        open={isAddEditOpen}
        onClose={() => { setIsAddEditOpen(false); setItemToEdit(null); }}
        item={itemToEdit}
        onSave={handleSaveItem}
        categories={initialCategories.filter((c) => c.id !== "all").map((c) => c.name)}
        suppliers={supplierOptions}
        locations={locationOptions}
      />
      <StockAdjustmentModal
        open={isAdjModalOpen}
        onClose={() => { setIsAdjModalOpen(false); setAdjTargetItem(null); }}
        items={items}
        selectedItem={adjTargetItem}
        onSaveAdjustment={handleStockAdjustment}
      />
    </motion.div>
  );
}