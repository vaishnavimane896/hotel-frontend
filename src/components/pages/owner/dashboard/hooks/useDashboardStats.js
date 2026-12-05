import { CHART_COLORS, buildRevenueSeries, localDayKey } from "@/components/pages/owner/dashboard/dashboardUtils";
import { orderBill } from "@/lib/orderUtils";
import { useMemo } from "react";

export default function useDashboardStats({
  inventory,
  menuItems,
  now,
  orders,
  tables,
  timePeriod,
}) {
  const todayOrders = useMemo(() => orders.filter((order) => localDayKey(order.placedAt) === localDayKey(now)), [orders, now]);
  const revenueToday = todayOrders.filter((order) => order.status === "Completed").reduce((sum, order) => sum + orderBill(order).total, 0);
  const eligibleTodayOrders = todayOrders.filter((order) => order.status !== "Cancelled");
  const currentChartData = useMemo(() => buildRevenueSeries(orders, timePeriod, now), [orders, timePeriod, now]);
  const categoryTotals = useMemo(() => {
    const totals = new Map();
    const menuById = new Map(menuItems.map((item) => [item.id, item]));
    const menuByName = new Map(menuItems.map((item) => [item.name.toLowerCase(), item]));
    orders.filter((order) => order.status === "Completed" && localDayKey(order.placedAt) === localDayKey(now)).forEach((order) => {
      order.items.forEach((line) => {
        const menuItem = menuById.get(line.menuItemId) || menuByName.get(line.name.toLowerCase());
        const category = menuItem?.categoryName || menuItem?.category || "Uncategorised";
        totals.set(category, (totals.get(category) || 0) + Number(line.price) * Number(line.qty || line.quantity || 0));
      });
    });
    const sum = [...totals.values()].reduce((total, value) => total + value, 0);
    return sum ? [...totals.entries()].sort((a, b) => b[1] - a[1]).map(([name, value], index) => ({ name, pct: Math.round(value / sum * 100), color: CHART_COLORS[index % CHART_COLORS.length] })) : [{ name: "No sales yet", pct: 100, color: "#e2e8f0" }];
  }, [orders, menuItems, now]);
  const topDishes = useMemo(() => {
    const menuById = new Map(menuItems.map((item) => [item.id, item]));
    const totals = new Map();
    orders.filter((order) => order.status !== "Cancelled").forEach((order) => order.items.forEach((line) => {
      const id = line.menuItemId || line.name;
      const current = totals.get(id) || { id, name: line.name, orders: 0, revenue: 0, img: menuById.get(line.menuItemId)?.image || "" };
      current.orders += Number(line.qty || line.quantity || 0);
      current.revenue += Number(line.price) * Number(line.qty || line.quantity || 0);
      totals.set(id, current);
    }));
    return [...totals.values()].sort((a, b) => b.orders - a.orders).slice(0, 4).map((dish, index) => ({ ...dish, rank: index + 1 }));
  }, [orders, menuItems]);
  const inventoryAlerts = useMemo(() => inventory.filter((item) => item.status === "Low Stock" || item.status === "Out of Stock").map((item) => ({
    item: item.name, qty: `${item.stock} ${item.unit} ${item.status === "Out of Stock" ? "remaining" : "left"}`, severity: item.status === "Out of Stock" ? "high" : "medium",
  })).slice(0, 4), [inventory]);
  const categoryData = categoryTotals;
  const tablesSnapshot = tables.slice(0, 9).map((table) => ({ id: table.id, name: table.name || table.number, seats: table.capacity, status: table.status }));

  return {
    todayOrders,
    revenueToday,
    eligibleTodayOrders,
    currentChartData,
    topDishes,
    inventoryAlerts,
    categoryData,
    tablesSnapshot,
  };
}
