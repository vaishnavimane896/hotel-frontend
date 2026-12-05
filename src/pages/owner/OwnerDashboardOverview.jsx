import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import HeroBanner, { heroPrimaryBtn, heroPrimaryStyle } from "@/components/common/HeroBanner";
import HotelOrderModal from "@/components/pages/owner/orders/HotelOrderModal";
import { getErrorMessage } from "@/lib/api";
import { getGreeting } from "@/components/pages/owner/dashboard/dashboardUtils";
import useDashboardData from "@/components/pages/owner/dashboard/hooks/useDashboardData";
import useDashboardClock from "@/components/pages/owner/dashboard/hooks/useDashboardClock";
import useDashboardStats from "@/components/pages/owner/dashboard/hooks/useDashboardStats";
import useChartScale from "@/components/pages/owner/dashboard/hooks/useChartScale";
import useStatCards from "@/components/pages/owner/dashboard/hooks/useStatCards";
import DashboardStatCards from "@/components/pages/owner/dashboard/DashboardStatCards";
import DashboardQuickActions from "@/components/pages/owner/dashboard/DashboardQuickActions";
import RevenueChartCard from "@/components/pages/owner/dashboard/RevenueChartCard";
import CategoryPerformanceCard from "@/components/pages/owner/dashboard/CategoryPerformanceCard";
import LiveOrdersCard from "@/components/pages/owner/dashboard/LiveOrdersCard";
import TableStatusCard from "@/components/pages/owner/dashboard/TableStatusCard";
import UpcomingEventsCard from "@/components/pages/owner/dashboard/UpcomingEventsCard";
import TopDishesCard from "@/components/pages/owner/dashboard/TopDishesCard";
import LowInventoryCard from "@/components/pages/owner/dashboard/LowInventoryCard";

export default function OwnerDashboardOverview() {
  const navigate = useNavigate();
  const [timePeriod, setTimePeriod] = useState("today");
  const [metric, setMetric] = useState("revenue");
  const {
    orders,
    tables,
    customers,
    menuItems,
    inventory,
    upcomingEvents,
    eventRequests,
    createOrderMutation,
    orderError,
    setOrderError,
    loadError,
  } = useDashboardData();
  const [activeOrderFilter, setActiveOrderFilter] = useState("All Orders");
  const [isNewOrderOpen, setIsNewOrderOpen] = useState(false);
  const { now, dateStr } = useDashboardClock();
  const handleCreateOrder = (order) => {
    const payload = { ...order };
    ['id', 'token', 'placedAt', 'history'].forEach((k) => delete payload[k]);
    setOrderError("");
    createOrderMutation.mutate(payload, { onError: (err) => setOrderError(getErrorMessage(err, "Could not create the order.")) });
  };
  const {
    todayOrders,
    revenueToday,
    eligibleTodayOrders,
    currentChartData,
    topDishes,
    inventoryAlerts,
    categoryData,
    tablesSnapshot,
  } = useDashboardStats({ inventory, menuItems, now, orders, tables, timePeriod });

  // Chart scale: round the max up to a "nice" number so the axis ticks match the bars
  const { isRev, niceMax, ticks, fmtAxis } = useChartScale({ currentChartData, metric });

  const { stats } = useStatCards({ customers, eligibleTodayOrders, revenueToday, todayOrders });

  const filteredOrders = orders
    .filter((order) => activeOrderFilter === "All Orders" ||
      (activeOrderFilter === "Preparing" && ["Confirmed", "Preparing"].includes(order.status)) || order.status === activeOrderFilter)
    .slice().sort((a, b) => b.placedAt - a.placedAt).slice(0, 6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="sec-scope p-4 sm:p-5 space-y-5 max-w-[1500px] mx-auto"
    >
      {/* ── Greeting Hero Banner (shared) ── */}
      <HeroBanner
        eyebrow={`TODAY · ${dateStr}`.toUpperCase()}
        title={`${getGreeting()}, welcome back!`}
        subtitle="Live sales, kitchen orders, seating, and stock from your current restaurant records."
        image="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80"
        imagePosition="center"
        actions={
          <Button
            onClick={() => setIsNewOrderOpen(true)}
            className={heroPrimaryBtn}
            style={heroPrimaryStyle}
          >
            <Plus className="h-4 w-4" /> New Order
          </Button>
        }
      />

      {loadError && (
        <div role="alert" className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <span>{getErrorMessage(loadError.error, "Could not load some dashboard data.")}</span>
          <Button type="button" variant="link" size="xs" className="h-auto p-0 font-semibold" onClick={() => loadError.refetch()}>Retry</Button>
        </div>
      )}
      {orderError && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{orderError}</p>}

      <HotelOrderModal
        open={isNewOrderOpen}
        onClose={() => setIsNewOrderOpen(false)}
        tables={tables}
        menuItems={menuItems}
        orders={orders}
        onCreate={handleCreateOrder}
      />

      {/* ── Stats Cards ── */}
      <DashboardStatCards stats={stats} />

      {/* ── Quick Actions Strip ── */}
      <DashboardQuickActions navigate={navigate} setIsNewOrderOpen={setIsNewOrderOpen} />

      {/* ── Revenue Chart + Category Performance ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {/* Revenue & Orders chart */}
        <div className="lg:col-span-2">
          <RevenueChartCard
            currentChartData={currentChartData}
            fmtAxis={fmtAxis}
            isRev={isRev}
            metric={metric}
            niceMax={niceMax}
            setMetric={setMetric}
            setTimePeriod={setTimePeriod}
            ticks={ticks}
            timePeriod={timePeriod}
         />
        </div>

        {/* Category Performance */}
        <div>
          <CategoryPerformanceCard categoryData={categoryData} revenueToday={revenueToday} />
        </div>
      </div>

      {/* ── Live Kitchen Orders + Table Status ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {/* Live Kitchen Orders */}
        <div className="lg:col-span-2">
          <LiveOrdersCard
            activeOrderFilter={activeOrderFilter}
            filteredOrders={filteredOrders}
            navigate={navigate}
            setActiveOrderFilter={setActiveOrderFilter}
         />
        </div>

        {/* Table Status */}
        <div>
          <TableStatusCard navigate={navigate} tablesSnapshot={tablesSnapshot} />
        </div>
      </div>

      {/* ── Upcoming Events ── */}
      <UpcomingEventsCard eventRequests={eventRequests} navigate={navigate} upcomingEvents={upcomingEvents} />

      {/* ── Top Performing Dishes + Inventory Alerts ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Top Performing Dishes */}
        <TopDishesCard navigate={navigate} topDishes={topDishes} />

        {/* Low Inventory Alerts */}
        <LowInventoryCard inventoryAlerts={inventoryAlerts} navigate={navigate} />
      </div>
    </motion.div>
  );
}
