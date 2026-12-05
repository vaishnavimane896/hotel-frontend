import * as React from "react";
import { motion } from "motion/react";
import {
  Cake,
  ChevronLeft,
  ChevronRight,
  Crown,
  Download,
  Gem,
  Pause,
  Plus,
  RefreshCw,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import DesignCard from "@/components/common/DesignCard";
import { ToolbarCard } from "@/components/common/Toolbar";
import ScrollableTabNav from "@/components/common/ScrollableTabNav";
import { FilterSelect } from "@/components/common/DesignForm";
import HeroBanner, { heroPrimaryBtn, heroPrimaryStyle } from "@/components/common/HeroBanner";
import { initialTags } from "@/data/customersData";
import {
  useCreateCustomer,
  useCustomers,
  useDeleteCustomer,
  useUpdateCustomer,
} from "@/api/customersApi";
import { getErrorMessage } from "@/lib/api";
import CustomerProfileSheet from "@/components/pages/owner/customers/CustomerProfileSheet";
import AddEditCustomerModal from "@/components/pages/owner/customers/AddEditCustomerModal";
import useCustomersView from "@/components/pages/owner/customers/hooks/useCustomersView";
import useCustomerActions from "@/components/pages/owner/customers/hooks/useCustomerActions";
import CustomerMetricCards from "@/components/pages/owner/customers/CustomerMetricCards";
import CustomerRows from "@/components/pages/owner/customers/CustomerRows";

export default function CustomersPage() {
  const customersQuery = useCustomers();
  const customers = React.useMemo(() => customersQuery.data ?? [], [customersQuery.data]);
  const createCustomer = useCreateCustomer();
  const updateCustomer = useUpdateCustomer();
  const deleteCustomer = useDeleteCustomer();
  const [actionError, setActionError] = React.useState("");
  const [tags] = React.useState(initialTags);

  const {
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
  } = useCustomersView({ customers });

  const { handleSaveCustomer, handleDeleteCustomer } = useCustomerActions({
    createCustomer,
    deleteCustomer,
    setActionError,
    setSelectedCustomer,
    updateCustomer,
  });

  const tabs = [
    { id: "all", label: "All Customers", count: metrics.total, icon: Users },
    { id: "vip", label: "VIP", count: metrics.vip, icon: Crown },
    { id: "regular", label: "Regular", count: metrics.returning, icon: RefreshCw },
    { id: "new", label: "New", count: metrics.newCust, icon: Sparkles },
    { id: "birthday", label: "Birthday", count: metrics.birthdays, icon: Cake },
    { id: "highvalue", label: "High Value", count: metrics.highValue, icon: Gem },
    { id: "inactive", label: "Inactive", count: metrics.inactive, icon: Pause },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="sec-scope p-4 sm:p-5 space-y-5 max-w-[1500px] mx-auto"
    >
      {/* ── Hero Banner (shared) ── */}
      <HeroBanner
        eyebrow="CUSTOMER MANAGEMENT"
        title="Your Customers, Our Priority"
        subtitle="Manage customer information, track visit history, preferences, and build better relationships with your guests."
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80"
        imagePosition="center"
        actions={
          <Button
            onClick={() => { setCustomerToEdit(null); setIsFormOpen(true); }}
            className={heroPrimaryBtn}
            style={heroPrimaryStyle}
          >
            <Plus className="h-4 w-4" /> Add Customer
          </Button>
        }
      />

      {/* ── Metrics ── */}
      <CustomerMetricCards metrics={metrics} />

      {/* ── Birthday This Month ── */}
      {metrics.birthdays > 0 && (
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-pink-200/80 bg-pink-50/60 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-pink-100 text-pink-600 text-lg">🎂</span>
            <div>
              <p className="text-sm font-bold text-foreground">{metrics.birthdays} Customer Birthday{metrics.birthdays > 1 ? "s" : ""} This Month</p>
              <p className="text-[11px] text-muted-foreground">Send a special offer to celebrate their day</p>
            </div>
          </div>
          <Button variant="ghost"
            type="button"
            onClick={() => setActiveTab("birthday")}
            className="h-auto border-0 justify-start ml-auto flex items-center gap-2 rounded-xl bg-pink-500 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-pink-600 transition-colors"
          >
            <Cake className="h-3.5 w-3.5" /> View Birthday Customers
          </Button>
        </div>
      )}

      {/* ── Search + Export bar ── */}
      <ToolbarCard search={searchTerm} onSearch={setSearchTerm} placeholder="Search by name, phone, email, or table...">
        <FilterSelect value={timeFilter} onChange={setTimeFilter} options={["All Time", "This Month", "Last Month"]} className="h-10" />
        <FilterSelect value={tagFilter} onChange={setTagFilter} options={["All Tags", "VIP", "Regular"]} className="h-10" />
        <FilterSelect value={statusFilter} onChange={setStatusFilter} options={["All Status", "Active", "Inactive", "Blocked"]} className="h-10" />
    <Button variant="outline" size="sm" onClick={() => {
          const rows = [["Customer ID", "First Name", "Last Name", "Phone", "Email", "Visits", "Total Spent", "Status"],
            ...filteredCustomers.map((c) => [c.id, c.firstName, c.lastName, c.phone, c.email, c.visits, c.totalSpent, c.status])];
          const csv = rows.map((row) => row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
          const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
          const link = document.createElement("a"); link.href = url; link.download = "customers.csv"; link.click();
          window.setTimeout(() => URL.revokeObjectURL(url), 0);
        }} className="gap-2 h-10 rounded-xl text-xs font-semibold border-primary text-primary hover:bg-primary-50 hover:text-primary">
          <Download className="h-3.5 w-3.5" /> Export
        </Button>
      </ToolbarCard>

      {/* ── Type Tabs ── */}
      <ScrollableTabNav
        activeTab={activeTab}
        onChange={setActiveTab}
        showAllOptions={false}
        tabs={tabs.map((t) => ({ id: t.id, label: `${t.label} (${t.count})`, icon: t.icon }))}
      />

      {/* ── Customers Table ── */}
      <DesignCard index art={null} icon={Users} title="Customers" desc="Everyone who has dined with you." padded={false}>
        {/* Table header */}
        <div className="grid grid-cols-[auto_2fr_1.5fr_0.8fr_0.8fr_1fr_0.8fr_auto] gap-4 items-center px-5 py-3 border-y border-primary-100/70 bg-primary-50/40">
          <Checkbox aria-label="Select all customers" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Customer</span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Contact</span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Visits</span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Spent</span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Last Visit</span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Loyalty Status</span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Actions</span>
        </div>

        {/* Table rows */}
        <div className="divide-y divide-slate-50">
          <CustomerRows
            filteredCustomers={filteredCustomers}
            handleDeleteCustomer={handleDeleteCustomer}
            setCustomerToEdit={setCustomerToEdit}
            setIsFormOpen={setIsFormOpen}
            setSelectedCustomer={setSelectedCustomer}
         />

          {customersQuery.isLoading && (
            <div className="py-16 text-center text-sm font-semibold text-slate-400">Loading customers...</div>
          )}
          {customersQuery.isError && (
            <div className="flex flex-col items-center gap-3 py-16 text-rose-600">
              <p className="text-sm font-semibold">{getErrorMessage(customersQuery.error, "Could not load customers.")}</p>
              <Button variant="outline" size="sm" onClick={() => customersQuery.refetch()}>Retry</Button>
            </div>
          )}
          {!customersQuery.isLoading && !customersQuery.isError && filteredCustomers.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-400">
              <Users className="h-10 w-10" />
              <p className="text-sm font-semibold">
                {customers.length === 0 ? "No customers yet. Add one, or they will appear when guests sign up on the website." : "No customers match your search"}
              </p>
            </div>
          )}
          {actionError && <p role="alert" className="px-5 py-3 text-xs font-semibold text-rose-600">{actionError}</p>}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-primary-100/70 bg-primary-50/30">
          <p className="text-xs text-muted-foreground font-medium">
            Showing {filteredCustomers.length ? 1 : 0} to {filteredCustomers.length} of {filteredCustomers.length} customers
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon-sm" className="rounded-lg text-muted-foreground" disabled aria-label="Previous page">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button size="icon" className="h-8 w-8 rounded-lg bg-primary text-white text-xs font-bold hover:bg-primary">1</Button>
            <Button variant="outline" size="icon-sm" className="rounded-lg text-muted-foreground" disabled aria-label="Next page">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </DesignCard>

      {/* Modals */}
      <CustomerProfileSheet
        customer={selectedCustomer}
        open={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomer(null)}
        onEdit={(c) => { setCustomerToEdit(c); setIsFormOpen(true); }}
        onDelete={handleDeleteCustomer}
      />
      <AddEditCustomerModal
        open={isFormOpen}
        onClose={() => { setIsFormOpen(false); setCustomerToEdit(null); }}
        customer={customerToEdit}
        onSave={handleSaveCustomer}
        availableTags={tags}
      />
    </motion.div>
  );
}
