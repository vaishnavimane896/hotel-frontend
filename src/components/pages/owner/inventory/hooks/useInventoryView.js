import { useMemo, useState } from "react";
import useDebouncedValue from "@/hooks/useDebouncedValue";

export default function useInventoryView({ items }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebouncedValue(searchTerm);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [supplierFilter, setSupplierFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("name");

  const [selectedItem, setSelectedItem] = useState(null);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [isAdjModalOpen, setIsAdjModalOpen] = useState(false);
  const [adjTargetItem, setAdjTargetItem] = useState(null);

  const metrics = useMemo(() => {
    const totalItems = items.length;
    const inStock = items.filter((i) => i.status === "In Stock").length;
    const lowStock = items.filter((i) => i.status === "Low Stock").length;
    const outOfStock = items.filter((i) => i.status === "Out of Stock").length;
    const totalVal = items.reduce((acc, i) => acc + i.stock * i.costPerUnit, 0);
    return { totalItems, inStock, lowStock, outOfStock, totalVal };
  }, [items]);

  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        const matchesCategory =
          selectedCategory === "all" ||
          item.category.toLowerCase() === selectedCategory.toLowerCase();
        const matchesSearch =
          item.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
          item.sku.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
          item.supplier.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
        const matchesStatus = statusFilter === "ALL" || item.status === statusFilter;
        const matchesSupplier = supplierFilter === "ALL" || item.supplier === supplierFilter;
        return matchesCategory && matchesSearch && matchesStatus && matchesSupplier;
      })
      .sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "stock") return a.stock - b.stock;
        if (sortBy === "value") return b.stock * b.costPerUnit - a.stock * a.costPerUnit;
        return 0;
      });
  }, [items, selectedCategory, debouncedSearchTerm, statusFilter, supplierFilter, sortBy]);

  return {
    selectedCategory,
    setSelectedCategory,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    supplierFilter,
    setSupplierFilter,
    sortBy,
    setSortBy,
    selectedItem,
    setSelectedItem,
    itemToEdit,
    setItemToEdit,
    isAddEditOpen,
    setIsAddEditOpen,
    isAdjModalOpen,
    setIsAdjModalOpen,
    adjTargetItem,
    setAdjTargetItem,
    metrics,
    filteredItems,
  };
}
