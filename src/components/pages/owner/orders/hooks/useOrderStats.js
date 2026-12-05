import {
  ORDER_TYPES,
  isActive,
  isDelayed,
  orderBill,
} from "@/lib/orderUtils";
import * as React from "react";

export default function useOrderStats({ now, orders }) {
  const stats = React.useMemo(() => {
    const dateKey = (timestamp) => {
      const date = new Date(timestamp);
      return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    };
    const today = new Date(now);
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    const live = orders.filter(isActive);
    const kitchen = orders.filter((o) => o.status === "Confirmed" || o.status === "Preparing");
    const todaySales = orders.filter((o) => o.status === "Completed" && dateKey(o.placedAt) === dateKey(today.getTime())).reduce((s, o) => s + orderBill(o).total, 0);
    const yesterdaySales = orders.filter((o) => o.status === "Completed" && dateKey(o.placedAt) === dateKey(yesterday.getTime())).reduce((s, o) => s + orderBill(o).total, 0);
    return {
      total: orders.length,
      active: live.length,
      fresh: orders.filter((o) => o.status === "New").length,
      kitchen: kitchen.length,
      kitchenDelayed: kitchen.filter((o) => isDelayed(o, now)).length,
      ready: orders.filter((o) => o.status === "Ready").length,
      done: orders.filter((o) => o.status === "Completed").length,
      cancelled: orders.filter((o) => o.status === "Cancelled").length,
      delayed: live.filter((o) => isDelayed(o, now)).length,
      revenue: todaySales,
      growth: yesterdaySales > 0 ? ((todaySales - yesterdaySales) / yesterdaySales) * 100 : null,
    };
  }, [orders, now]);

  const statusCounts = { ALL: stats.total, New: stats.fresh, KITCHEN: stats.kitchen, Ready: stats.ready, Completed: stats.done, Cancelled: stats.cancelled };
  const typeCounts = React.useMemo(() => {
    const c = { ALL: orders.length };
    ORDER_TYPES.forEach((t) => (c[t] = orders.filter((o) => o.type === t).length));
    return c;
  }, [orders]);

  return { stats, statusCounts, typeCounts };
}
