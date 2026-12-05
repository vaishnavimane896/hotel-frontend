import { STATUS } from "@/lib/bookingUtils";
import { useBookings } from "@/hooks/useBookings";
import { useCreateOrder, useOrders } from "@/api/ordersApi";
import { useCustomers } from "@/api/customersApi";
import useEvents from "@/hooks/public/useEvents";
import { useMemo, useState } from "react";
import { useMenuItems } from "@/api/menuApi";
import { usePersistentCollection } from "@/lib/usePersistentCollection";
import { useTables } from "@/api/tablesApi";

export default function useDashboardData() {
  const ordersQuery = useOrders();
  const tablesQuery = useTables();
  const customersQuery = useCustomers();
  const menuQuery = useMenuItems();
  const orders = useMemo(() => ordersQuery.data || [], [ordersQuery.data]);
  const tables = useMemo(() => tablesQuery.data || [], [tablesQuery.data]);
  const customers = useMemo(() => customersQuery.data || [], [customersQuery.data]);
  const menuItems = useMemo(() => menuQuery.data || [], [menuQuery.data]);
  const [inventory] = usePersistentCollection("inventory", []);
  const allEvents = useEvents();
  const { bookings } = useBookings();
  const upcomingEvents = useMemo(() => allEvents.filter((e) => !e.ended).slice(0, 3), [allEvents]);
  const eventRequests = useMemo(() => bookings.filter((b) => (b.kind === "event" || b.kind === "private") && (b.status === STATUS.PENDING || b.status === STATUS.WAITLIST)).length, [bookings]);
  const createOrderMutation = useCreateOrder();
  const [orderError, setOrderError] = useState("");
  const loadError = [ordersQuery, tablesQuery, customersQuery, menuQuery].find((q) => q.isError);

  return {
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
  };
}
