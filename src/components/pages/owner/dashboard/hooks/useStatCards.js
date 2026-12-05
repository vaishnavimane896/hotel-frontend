import {
  IndianRupee,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import { formatINR } from "@/components/pages/owner/dashboard/dashboardUtils";

export default function useStatCards({ customers, eligibleTodayOrders, revenueToday, todayOrders }) {
  const avgOrderValue = eligibleTodayOrders.length ? Math.round(revenueToday / eligibleTodayOrders.length) : 0;
  const stats = [
    { title: "Total Revenue", value: formatINR(revenueToday), subtitle: "Today’s non-cancelled sales", subtitleColor: "text-muted-foreground", icon: IndianRupee, iconBg: "bg-primary-100 text-primary-600" },
    { title: "Total Orders", value: String(todayOrders.length), subtitle: "Orders placed today", subtitleColor: "text-muted-foreground", icon: ShoppingBag, iconBg: "bg-blue-100 text-blue-600" },
    { title: "Total Customers", value: customers.length.toLocaleString("en-IN"), subtitle: "Saved customer profiles", subtitleColor: "text-muted-foreground", icon: Users, iconBg: "bg-emerald-100 text-emerald-600" },
    { title: "Average Order Value", value: formatINR(avgOrderValue), subtitle: "Per non-cancelled order today", subtitleColor: "text-muted-foreground", icon: TrendingUp, iconBg: "bg-purple-100 text-purple-600" },
  ];

  return { stats };
}
