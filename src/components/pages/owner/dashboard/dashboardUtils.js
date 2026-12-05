import { orderBill } from "@/lib/orderUtils";

export const formatINR = (amount) => `₹${Math.round(amount).toLocaleString("en-IN")}`;

export const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  if (h < 20) return "Good Evening";
  return "Good Night";
};

export const CHART_COLORS = ["#2d5bff", "#3B82F6", "#10B981", "#8B5CF6", "#F59E0B", "#EC4899"];

export const localDayKey = (date) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export const buildRevenueSeries = (orders, period, now = new Date()) => {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  if (period === "today") {
    const rows = orders.filter((o) => o.status !== "Cancelled" && localDayKey(o.placedAt) === localDayKey(start));
    const sales = rows.filter((o) => o.status === "Completed");
    return [{ time: "Today", revenue: sales.reduce((sum, o) => sum + orderBill(o).total, 0), orders: rows.length }];
  }
  const days = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(start);
    const offset = index - 6;
    day.setDate(day.getDate() + offset);
    return day;
  });
  if (period === "month") {
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const count = Math.ceil(new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() / 7);
    return Array.from({ length: count }, (_, index) => {
      const from = new Date(monthStart);
      from.setDate(1 + index * 7);
      const to = new Date(from);
      to.setDate(from.getDate() + 7);
      const rows = orders.filter((o) => o.status !== "Cancelled" && o.placedAt >= from.getTime() && o.placedAt < to.getTime());
      const sales = rows.filter((o) => o.status === "Completed");
      return { time: `Week ${index + 1}`, revenue: sales.reduce((sum, o) => sum + orderBill(o).total, 0), orders: rows.length };
    });
  }
  return days.map((day) => {
    const rows = orders.filter((o) => o.status !== "Cancelled" && localDayKey(o.placedAt) === localDayKey(day));
    const sales = rows.filter((o) => o.status === "Completed");
    return { time: day.toLocaleDateString("en-IN", { weekday: "short" }), revenue: sales.reduce((sum, o) => sum + orderBill(o).total, 0), orders: rows.length };
  });
};

export const tableStatusColor = (s) => {
  if (s === "Occupied") return "bg-rose-100 text-rose-600 border-rose-200";
  if (s === "Reserved") return "bg-amber-100 text-amber-600 border-amber-200";
  if (s === "Available") return "bg-emerald-100 text-emerald-600 border-emerald-200";
  return "bg-slate-100 text-slate-600";
};

export const tableCardBg = (s) => {
  if (s === "Occupied") return "bg-rose-50/60 border-rose-200/60";
  if (s === "Reserved") return "bg-amber-50/60 border-amber-200/60";
  return "bg-card border-slate-200/60";
};
