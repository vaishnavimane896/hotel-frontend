import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ChevronDown,
  Download,
  LayoutGrid,
  List,
  Plus,
  SearchX,
  Settings,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FilterSelect } from "@/components/common/DesignForm";
import { IconToggle, ToolbarCard } from "@/components/common/Toolbar";
import ScrollableTabNav from "@/components/common/ScrollableTabNav";
import HeroBanner, { heroPrimaryBtn, heroPrimaryStyle, heroSecondaryBtn } from "@/components/common/HeroBanner";
import menuHero from "@/assets/hero-menu.jpg";
import { AddEditDishModal } from "@/components/pages/owner/menu/AddEditDishModal";
import { getErrorMessage } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { OWNER_PATHS } from "@/routes/paths";
import useMenuData from "@/components/pages/owner/menu/hooks/useMenuData";
import useMenuView from "@/components/pages/owner/menu/hooks/useMenuView";
import useMenuActions from "@/components/pages/owner/menu/hooks/useMenuActions";
import MenuStatCards from "@/components/pages/owner/menu/MenuStatCards";
import MenuItemsGrid from "@/components/pages/owner/menu/MenuItemsGrid";

export default function MenuModule() {
  const navigate = useNavigate();
  const {
    isLoading,
    isError,
    loadError,
    refetch,
    categoryData,
    createDish,
    updateDish,
    setAvailability,
    deleteDish,
    importCsv,
    items,
  } = useMenuData();
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    availabilityFilter,
    setAvailabilityFilter,
    viewMode,
    setViewMode,
    setSelectedIds,
    isModalOpen,
    setIsModalOpen,
    itemToEdit,
    setItemToEdit,
    importInputRef,
    categories,
    stats,
    filteredItems,
  } = useMenuView({ categoryData, items });

  const {
    openAdd,
    openEdit,
    handleSave,
    handleToggle,
    handleDelete,
    handleImportFile,
  } = useMenuActions({
    categories,
    createDish,
    deleteDish,
    importCsv,
    itemToEdit,
    items,
    setAvailability,
    setIsModalOpen,
    setItemToEdit,
    setSelectedIds,
    updateDish,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 sm:p-5 space-y-5 max-w-[1500px] mx-auto"
    >
      {/* ── Hero Banner ── */}
      <HeroBanner
        eyebrow="MENU MANAGEMENT"
        title="Create Amazing Dishes"
        subtitle="Manage your menu items, categories, pricing and availability. Keep your menu fresh and your customers happy."
        image={menuHero}
        imagePosition="right center"
        actions={
          <>
            <Button
              onClick={openAdd}
              className={heroPrimaryBtn}
              style={heroPrimaryStyle}
            >
              <Plus className="h-4 w-4" /> Add Item <ChevronDown className="h-3.5 w-3.5" />
            </Button>
            <Button variant="outline" onClick={() => importInputRef.current?.click()} className={heroSecondaryBtn}>
              <Download className="h-3.5 w-3.5 rotate-180" /> Import Items
            </Button>
            <Button variant="outline" onClick={() => navigate(`${OWNER_PATHS.settings}/menu`)} className={heroSecondaryBtn}>
              <Settings className="h-3.5 w-3.5" /> Menu Settings
            </Button>
            <Input ref={importInputRef} type="file" accept=".csv,text/csv" className="hidden" onChange={handleImportFile} />
          </>
        }
      />

      {isLoading && <p role="status" className="text-sm text-muted-foreground">Loading menu…</p>}
      {isError && (
        <div role="alert" className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <span>{getErrorMessage(loadError, "Could not load the menu.")}</span>
          <Button size="sm" variant="outline" onClick={() => refetch()}>Retry</Button>
        </div>
      )}

      {/* ── Stats Row ── */}
      <MenuStatCards stats={stats} />

      {/* ── Unavailable Items Alert ── */}
      {stats.unavailable > 0 && (
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-rose-200/70 bg-rose-50/50 px-4 py-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-100 text-rose-500 shrink-0">
            <XCircle className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-bold text-foreground">{stats.unavailable} dish{stats.unavailable > 1 ? "es are" : " is"} currently unavailable</p>
            <p className="text-[11px] text-muted-foreground">These items won't appear on the digital menu until re-enabled</p>
          </div>
          <Button variant="ghost"
            type="button"
            onClick={() => setAvailabilityFilter("unavailable")}
            className="h-auto justify-start ml-auto flex items-center gap-1.5 rounded-xl border border-rose-200 bg-card px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <XCircle className="h-3.5 w-3.5" /> Show Unavailable
          </Button>
        </div>
      )}

      {/* ── Category Tab Filters ── */}
      <ScrollableTabNav
        activeTab={selectedCategory}
        onChange={setSelectedCategory}
        tabs={[
          { id: "all", label: `All Items (${items.length})` },
          ...categories.map((cat) => ({ id: cat.id, label: `${cat.name} (${cat.count})` })),
        ]}
      />

      {/* ── Search & Filters Bar ── */}
      <ToolbarCard search={searchQuery} onSearch={setSearchQuery} placeholder="Search dishes, descriptions, ingredients...">
        <FilterSelect
          value={availabilityFilter}
          onChange={setAvailabilityFilter}
          className="h-10"
          options={[
            { value: "all", label: "All Status" },
            { value: "available", label: "In Stock" },
            { value: "unavailable", label: "Out of Stock" },
          ]}
        />
        <FilterSelect
          value={sortBy}
          onChange={setSortBy}
          className="h-10"
          options={[
            { value: "name", label: "Name (A - Z)" },
            { value: "price-asc", label: "Price: Low to High" },
            { value: "price-desc", label: "Price: High to Low" },
          ]}
        />
        <IconToggle
          value={viewMode}
          onChange={setViewMode}
          options={[
            { id: "grid", icon: LayoutGrid, label: "Grid view" },
            { id: "list", icon: List, label: "List view" },
          ]}
        />
      </ToolbarCard>

      {/* ── Menu Items Grid ── */}
      {filteredItems.length > 0 ? (
        <MenuItemsGrid
          filteredItems={filteredItems}
          handleDelete={handleDelete}
          handleToggle={handleToggle}
          openEdit={openEdit}
       />
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-primary-200 bg-primary-50/30 py-20 text-slate-400">
          <SearchX className="h-10 w-10" />
          <p className="text-sm font-semibold">No dishes match your filters</p>
          <p className="text-xs">Try adjusting your search or category filter</p>
        </div>
      )}

      <AddEditDishModal
        open={isModalOpen}
        onOpenChange={(open) => { setIsModalOpen(open); if (!open) setItemToEdit(null); }}
        initialData={itemToEdit}
        onSave={handleSave}
        categories={categories}
      />
    </motion.div>
  );
}
