import * as React from "react";
import {
  isDelayed,
  isUnpaid,
  locationLabel,
  orderBill,
} from "@/lib/orderUtils";
import { matchesStatus } from "@/components/pages/owner/orders/ordersConfig";
import useDebouncedValue from "@/hooks/useDebouncedValue";

export default function useOrdersList({ now, orders }) {
  const [searchTerm, setSearchTerm] = React.useState("");
  const debouncedSearchTerm = useDebouncedValue(searchTerm);
  const [selectedStatus, setSelectedStatus] = React.useState("ALL");
  const [selectedType, setSelectedType] = React.useState("ALL");
  const [sortOrder, setSortOrder] = React.useState("newest");
  const [lateOnly, setLateOnly] = React.useState(false);
  const [allergyOnly, setAllergyOnly] = React.useState(false);
  const [unpaidOnly, setUnpaidOnly] = React.useState(false);
  const [checked, setChecked] = React.useState([]);
  const [selectedId, setSelectedId] = React.useState(null);
  const [openInCancel, setOpenInCancel] = React.useState(false);
  const [newOpen, setNewOpen] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState("10");

  const filteredOrders = React.useMemo(() => {
    const q = debouncedSearchTerm.trim().toLowerCase();
    return orders
      .filter((o) => {
        if (!matchesStatus(o, selectedStatus)) return false;
        if (selectedType !== "ALL" && o.type !== selectedType) return false;
        if (lateOnly && !isDelayed(o, now)) return false;
        if (allergyOnly && !o.allergy) return false;
        if (unpaidOnly && !isUnpaid(o)) return false;
        if (!q) return true;
        return (
          o.id.toLowerCase().includes(q) || o.type.toLowerCase().includes(q) ||
          locationLabel(o).toLowerCase().includes(q) || (o.guestName || "").toLowerCase().includes(q) ||
          o.items.some((i) => i.name.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sortOrder === "amount") return orderBill(b).total - orderBill(a).total;
        return sortOrder === "newest" ? b.placedAt - a.placedAt : a.placedAt - b.placedAt;
      });
  }, [orders, selectedStatus, selectedType, debouncedSearchTerm, sortOrder, lateOnly, allergyOnly, unpaidOnly, now]);

  const size = Number(pageSize);
  const pageCount = Math.max(1, Math.ceil(filteredOrders.length / size));
  const currentPage = Math.min(page, pageCount);
  const pagedOrders = filteredOrders.slice((currentPage - 1) * size, currentPage * size);
  const from = filteredOrders.length ? (currentPage - 1) * size + 1 : 0;
  const to = Math.min(currentPage * size, filteredOrders.length);

  const extraFilters = [lateOnly, allergyOnly, unpaidOnly].filter(Boolean).length;
  const hasActiveFilters = searchTerm !== "" || selectedStatus !== "ALL" || selectedType !== "ALL" || extraFilters > 0;

  // new filter → back to page 1 and drop the selection
  React.useEffect(() => {
    setPage(1);
    setChecked([]);
  }, [searchTerm, selectedStatus, selectedType, sortOrder, pageSize, lateOnly, allergyOnly, unpaidOnly]);

  const clearFilters = () => {
    setSearchTerm(""); setSelectedStatus("ALL"); setSelectedType("ALL"); setSortOrder("newest");
    setLateOnly(false); setAllergyOnly(false); setUnpaidOnly(false);
  };

  return {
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
  };
}
