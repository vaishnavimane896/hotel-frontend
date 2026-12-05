import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import DesignCard from "@/components/common/DesignCard";
import HeroBanner, { heroPrimaryBtn, heroPrimaryStyle, heroSecondaryBtn } from "@/components/common/HeroBanner";
import {
  ChevronsRight,
  ConciergeBell,
  Download,
  Plus,
  UtensilsCrossed,
} from "lucide-react";
import { getErrorMessage } from "@/lib/api";
import OrderDetailsSheet from "@/components/pages/owner/orders/OrderDetailsSheet";
import HotelOrderModal from "@/components/pages/owner/orders/HotelOrderModal";
import { useToast } from "@/components/pages/owner/settings/settingsUi";
import { OWNER_PATHS } from "@/routes/paths";
import useOrdersData from "@/components/pages/owner/orders/hooks/useOrdersData";
import useOrdersClock from "@/components/pages/owner/orders/hooks/useOrdersClock";
import useOrdersList from "@/components/pages/owner/orders/hooks/useOrdersList";
import useOrderStats from "@/components/pages/owner/orders/hooks/useOrderStats";
import useOrderSelection from "@/components/pages/owner/orders/hooks/useOrderSelection";
import useOrderActions from "@/components/pages/owner/orders/hooks/useOrderActions";
import OrdersSummaryBar from "@/components/pages/owner/orders/OrdersSummaryBar";
import OrdersStatusCards from "@/components/pages/owner/orders/OrdersStatusCards";
import OrdersFilterPanel from "@/components/pages/owner/orders/OrdersFilterPanel";
import OrdersTable from "@/components/pages/owner/orders/OrdersTable";

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function OrdersPage() {
  const navigate = useNavigate();
  const { show, Toast } = useToast();

  const {
    isLoading,
    isError,
    loadError,
    refetch,
    orders,
    tables,
    menuItems,
    statusMutation,
    bulkMutation,
    createMutation,
  } = useOrdersData();
  const { now, setNow } = useOrdersClock({ refetch });
  const {
    searchTerm,
    setSearchTerm,
    selectedStatus,
    setSelectedStatus,
    selectedType,
    setSelectedType,
    sortOrder,
    setSortOrder,
    lateOnly,
    setLateOnly,
    allergyOnly,
    setAllergyOnly,
    unpaidOnly,
    setUnpaidOnly,
    checked,
    setChecked,
    selectedId,
    setSelectedId,
    openInCancel,
    setOpenInCancel,
    newOpen,
    setNewOpen,
    setPage,
    pageSize,
    setPageSize,
    filteredOrders,
    pageCount,
    currentPage,
    pagedOrders,
    from,
    to,
    extraFilters,
    hasActiveFilters,
    clearFilters,
  } = useOrdersList({ now, orders });

  const selectedOrder = React.useMemo(() => orders.find((o) => o.id === selectedId) || null, [orders, selectedId]);

  /* ---------------- derived numbers ---------------- */

  const { stats, statusCounts, typeCounts } = useOrderStats({ now, orders });

  /* ---------------- filter + sort ---------------- */

  /* ---------------- selection ---------------- */

  const {
    allChecked,
    someChecked,
    toggleAll,
    toggleOne,
    checkedOrders,
    bulkAdvanceable,
  } = useOrderSelection({ checked, orders, pagedOrders, setChecked });

  /* ---------------- actions ---------------- */

  const {
    changeStatus,
    bulkAdvance,
    createOrder,
    copyId,
    openOrder,
    exportOrders,
    pickStatus,
  } = useOrderActions({
    bulkAdvanceable,
    bulkMutation,
    checkedOrders,
    clearFilters,
    createMutation,
    filteredOrders,
    orders,
    setChecked,
    setNow,
    setOpenInCancel,
    setSelectedId,
    setSelectedStatus,
    setSelectedType,
    show,
    statusMutation,
  });

  /* ---------------- render ---------------- */

  return (
    <div className="sec-scope mx-auto max-w-7xl space-y-5 p-4 sm:p-6">
      <Toast />

      {isLoading && <p role="status" className="px-1 text-sm text-muted-foreground">Loading orders…</p>}
      {isError && (
        <div role="alert" className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <span>{getErrorMessage(loadError, "Could not load orders.")}</span>
          <Button type="button" variant="link" size="xs" className="h-auto p-0 font-semibold" onClick={() => refetch()}>Retry</Button>
        </div>
      )}
      {/* 1. Page header — same HeroBanner setup as Customers / Inventory / Tables */}
      <HeroBanner
        eyebrow={`KITCHEN & ROOM SERVICE • ${stats.active} ACTIVE ORDERS`}
        title="Every Guest Order, Right on Time"
        subtitle="Room service, restaurant and takeaway orders, tracked from kitchen to guest."
        image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80"
        imagePosition="center"
        actions={
          <>
            <Button type="button" onClick={() => setNewOpen(true)} className={heroPrimaryBtn} style={heroPrimaryStyle}>
              <Plus className="h-4 w-4" /> New Order
            </Button>
            <Button type="button" variant="outline" onClick={() => navigate(OWNER_PATHS.menu)} className={heroSecondaryBtn}>
              <UtensilsCrossed className="h-3.5 w-3.5" /> View Menu
            </Button>
          </>
        }
      />

      {/* Sales strip (moved out of the header so the header stays the same size as other pages) */}
      <OrdersSummaryBar lateOnly={lateOnly} setLateOnly={setLateOnly} stats={stats} />

      {/* 2. Counters (click = filter) */}
      <OrdersStatusCards pickStatus={pickStatus} selectedStatus={selectedStatus} stats={stats} />

      {/* 3. Filters */}
      <OrdersFilterPanel
        allergyOnly={allergyOnly}
        clearFilters={clearFilters}
        extraFilters={extraFilters}
        hasActiveFilters={hasActiveFilters}
        lateOnly={lateOnly}
        searchTerm={searchTerm}
        selectedStatus={selectedStatus}
        selectedType={selectedType}
        setAllergyOnly={setAllergyOnly}
        setLateOnly={setLateOnly}
        setSearchTerm={setSearchTerm}
        setSelectedStatus={setSelectedStatus}
        setSelectedType={setSelectedType}
        setSortOrder={setSortOrder}
        setUnpaidOnly={setUnpaidOnly}
        sortOrder={sortOrder}
        statusCounts={statusCounts}
        typeCounts={typeCounts}
        unpaidOnly={unpaidOnly}
     />

      {/* 4. Live orders */}
      <DesignCard
        art={null}
        icon={ConciergeBell}
        title="Live Orders"
        desc="Click any order to see guest, items and bill details."
        padded={false}
        right={
          <div className="flex items-center gap-2.5">
            <Button type="button" variant="outline" onClick={exportOrders} className="h-10 gap-2 rounded-xl border-primary-300 bg-card text-xs font-bold text-primary hover:bg-primary-50 hover:text-primary">
              <Download className="h-4 w-4" /> Export Orders
            </Button>
            <Button type="button" onClick={() => setNewOpen(true)} className="h-10 gap-2 rounded-xl bg-primary px-4 text-xs font-bold text-white shadow-md shadow-primary-300/50 hover:bg-primary-600">
              <Plus className="h-4 w-4" /> New Order
            </Button>
          </div>
        }
      >
        {/* bulk bar */}
        {checked.length > 0 && (
          <div className="mx-3 mb-2 flex flex-wrap items-center gap-2 rounded-xl border border-primary-200 bg-primary-50 px-3 py-2 sm:mx-4">
            <span className="text-xs font-bold text-foreground">{checked.length} selected</span>
            <Button type="button" size="sm" disabled={bulkAdvanceable.length === 0} onClick={bulkAdvance} className="h-8 gap-1.5 rounded-lg bg-primary px-3 text-[11px] font-bold text-white hover:bg-primary-600 disabled:opacity-50">
              <ChevronsRight className="h-3.5 w-3.5" /> Move to next step ({bulkAdvanceable.length})
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={exportOrders} className="h-8 gap-1.5 rounded-lg border-primary-300 bg-card px-3 text-[11px] font-bold text-primary hover:bg-primary-50 hover:text-primary">
              <Download className="h-3.5 w-3.5" /> Export selected
            </Button>
            <Button variant="ghost" type="button" onClick={() => setChecked([])} className="h-auto border-0 ml-auto text-[11px] font-semibold text-muted-foreground hover:text-primary">Clear selection</Button>
          </div>
        )}

        <OrdersTable
          allChecked={allChecked}
          changeStatus={changeStatus}
          checked={checked}
          clearFilters={clearFilters}
          copyId={copyId}
          currentPage={currentPage}
          filteredOrders={filteredOrders}
          from={from}
          now={now}
          openOrder={openOrder}
          pageCount={pageCount}
          pageSize={pageSize}
          pagedOrders={pagedOrders}
          setPage={setPage}
          setPageSize={setPageSize}
          someChecked={someChecked}
          to={to}
          toggleAll={toggleAll}
          toggleOne={toggleOne}
       />
      </DesignCard>

      <OrderDetailsSheet
        order={selectedOrder}
        open={Boolean(selectedOrder)}
        onClose={() => setSelectedId(null)}
        onUpdateStatus={changeStatus}
        now={now}
        startInCancel={openInCancel}
      />
      <HotelOrderModal open={newOpen} onClose={() => setNewOpen(false)} orders={orders} tables={tables} menuItems={menuItems} onCreate={createOrder} />
    </div>
  );
}
