import * as React from "react";
import { isVip } from "@/components/pages/owner/customers/customersUi";
import useDebouncedValue from "@/hooks/useDebouncedValue";

export default function useCustomersView({ customers }) {
  const [searchTerm, setSearchTerm] = React.useState("");
  const debouncedSearchTerm = useDebouncedValue(searchTerm);
  const [activeTab, setActiveTab] = React.useState("all");
  const [timeFilter, setTimeFilter] = React.useState("All Time");
  const [tagFilter, setTagFilter] = React.useState("All Tags");
  const [statusFilter, setStatusFilter] = React.useState("All Status");

  const [selectedCustomer, setSelectedCustomer] = React.useState(null);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [customerToEdit, setCustomerToEdit] = React.useState(null);

  const metrics = React.useMemo(() => ({
    total: customers.length,
    newCust: customers.filter((c) => c.customerType === "New").length,
    returning: customers.filter((c) => c.customerType === "Returning" && !c.tags?.includes("VIP")).length,
    vip: customers.filter(isVip).length,
    birthdays: customers.filter((c) => c.birthday && new Date(c.birthday).getMonth() === new Date().getMonth()).length,
    highValue: customers.filter((c) => Number(c.totalSpent || 0) >= 10000 || c.tags?.includes("High Value")).length,
    inactive: customers.filter((c) => c.status === "Inactive" || c.tags?.includes("Inactive")).length,
  }), [customers]);

  const filteredCustomers = React.useMemo(() => {
    const query = debouncedSearchTerm.trim().toLowerCase();
    const now = new Date();
    return customers.filter((c) => {
      const matchesSearch =
        !query || `${c.firstName} ${c.lastName}`.toLowerCase().includes(query) ||
        (c.phone || "").toLowerCase().includes(query) || (c.email || "").toLowerCase().includes(query);

      const matchesTab =
        activeTab === "all" ||
        (activeTab === "vip" && isVip(c)) ||
        (activeTab === "regular" && c.customerType === "Returning" && !c.tags?.includes("VIP")) ||
        (activeTab === "new" && c.customerType === "New") ||
        (activeTab === "birthday" && c.birthday && new Date(c.birthday).getMonth() === now.getMonth()) ||
        (activeTab === "highvalue" && (Number(c.totalSpent || 0) >= 10000 || c.tags?.includes("High Value"))) ||
        (activeTab === "inactive" && (c.status === "Inactive" || c.tags?.includes("Inactive")));

      const joined = c.joinedDate ? new Date(`${c.joinedDate}T00:00:00`) : null;
      const matchesTime = timeFilter === "All Time" || (joined && !Number.isNaN(joined.getTime()) &&
        (timeFilter === "This Month"
          ? joined.getMonth() === now.getMonth() && joined.getFullYear() === now.getFullYear()
          : joined.getMonth() === (now.getMonth() + 11) % 12 && joined.getFullYear() === (now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear())));
      const matchesTag = tagFilter === "All Tags" || c.tags?.includes(tagFilter) ||
        (tagFilter === "Regular" && c.customerType === "Returning" && !c.tags?.includes("VIP"));
      const matchesStatus = statusFilter === "All Status" || c.status === statusFilter;

      return matchesSearch && matchesTab && matchesTime && matchesTag && matchesStatus;
    });
  }, [customers, debouncedSearchTerm, activeTab, timeFilter, tagFilter, statusFilter]);

  return {
    searchTerm,
    setSearchTerm,
    activeTab,
    setActiveTab,
    timeFilter,
    setTimeFilter,
    tagFilter,
    setTagFilter,
    statusFilter,
    setStatusFilter,
    selectedCustomer,
    setSelectedCustomer,
    isFormOpen,
    setIsFormOpen,
    customerToEdit,
    setCustomerToEdit,
    metrics,
    filteredCustomers,
  };
}
