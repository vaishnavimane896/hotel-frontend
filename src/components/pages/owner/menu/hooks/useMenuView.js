import React, { useMemo, useState } from "react";
import useDebouncedValue from "@/hooks/useDebouncedValue";

export default function useMenuView({ categoryData, items }) {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearchQuery = useDebouncedValue(searchQuery);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "list"
  const [, setSelectedIds] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToEdit, setItemToEdit] = useState(null);
  const importInputRef = React.useRef(null);

  const categories = useMemo(() => {
    const map = new Map((categoryData || []).map((c) => [c.id, { id: c.id, name: c.name, count: c.count ?? 0 }]));
    items.forEach((i) => {
      if (!map.has(i.categoryId)) map.set(i.categoryId, { id: i.categoryId, name: i.categoryName, count: 0 });
    });
    return [...map.values()];
  }, [categoryData, items]);

  const stats = useMemo(
    () => ({
      total: items.length,
      available: items.filter((i) => i.isAvailable).length,
      unavailable: items.filter((i) => !i.isAvailable).length,
      categories: categories.length }),
    [items, categories]
  );

  const filteredItems = useMemo(() => {
    const q = debouncedSearchQuery.trim().toLowerCase();
    return items
      .filter((i) => {
        const matchesSearch =
          !q ||
          i.name.toLowerCase().includes(q) ||
          (i.description || "").toLowerCase().includes(q) ||
          i.id.toLowerCase().includes(q);
        const matchesCategory =
          selectedCategory === "all" || i.categoryId === selectedCategory;
        const matchesAvailability =
          availabilityFilter === "all" ||
          (availabilityFilter === "available" ? i.isAvailable : !i.isAvailable);
        return matchesSearch && matchesCategory && matchesAvailability;
      })
      .sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        return 0;
      });
  }, [items, debouncedSearchQuery, selectedCategory, availabilityFilter, sortBy]);

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    availabilityFilter,
    setAvailabilityFilter,
    viewMode,
    setViewMode,
    setSelectedIds,
    isModalOpen,
    setIsModalOpen,
    itemToEdit,
    setItemToEdit,
    importInputRef,
    categories,
    stats,
    filteredItems };
}
