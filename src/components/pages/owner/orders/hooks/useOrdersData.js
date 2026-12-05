import * as React from "react";
import {
  useBulkAdvanceOrders,
  useChangeOrderStatus,
  useCreateOrder,
  useOrders,
} from "@/api/ordersApi";
import { useMenuItems } from "@/api/menuApi";
import { useTables } from "@/api/tablesApi";

export default function useOrdersData() {
  const { data: ordersData, isLoading, isError, error: loadError, refetch } = useOrders();
  const { data: tablesData } = useTables();
  const { data: menuData } = useMenuItems();
  const orders = React.useMemo(() => ordersData || [], [ordersData]);
  const tables = React.useMemo(() => tablesData || [], [tablesData]);
  const menuItems = React.useMemo(() => menuData || [], [menuData]);
  const statusMutation = useChangeOrderStatus();
  const bulkMutation = useBulkAdvanceOrders();
  const createMutation = useCreateOrder();

  return {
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
  };
}
