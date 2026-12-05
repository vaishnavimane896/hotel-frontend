import { useCallback, useEffect, useMemo, useState } from "react";
import { usePublicMenuCategories, usePublicMenuItems } from "@/api/menuApi";
import { toUiDish, categoryLabel } from "@/lib/userData";
import useDebouncedValue from "@/hooks/useDebouncedValue";

export const PAGE_SIZE = 12;
export const DIET_TYPES = [
  { id: "all", label: "All", test: () => true },
  { id: "veg", label: "Veg", test: (d) => d.veg },
  { id: "nonveg", label: "Non-Veg", test: (d) => !d.veg },
  { id: "vegan", label: "Vegan", test: (d) => d.labels?.some((x) => /vegan/i.test(x)) },
];

export function useMenuFilters() {
  const menuQuery = usePublicMenuItems();
  const categoriesQuery = usePublicMenuCategories();
  const dishes = useMemo(() => (menuQuery.data || []).filter((dish) => dish.isAvailable !== false).map(toUiDish), [menuQuery.data]);
  const categories = useMemo(() => [
    { id: "all", label: "All", count: dishes.length },
    ...(categoriesQuery.data || []).map((c) => ({ id: c.id, label: c.name || categoryLabel(c.id), count: c.count || 0 })),
  ], [categoriesQuery.data, dishes.length]);
  const priceMax = Math.max(50, Math.ceil(Math.max(...dishes.map((d) => d.price), 0) / 50) * 50);
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query);
  const [diet, setDiet] = useState("all");
  const [sort, setSort] = useState("popular");
  const [price, setPrice] = useState([0, priceMax]);
  const [pageState, setPageState] = useState({ page: 1, sig: "" });
  useEffect(() => setPrice((current) => [current[0], priceMax]), [priceMax]);
  const priceChanged = price[0] !== 0 || price[1] !== priceMax;
  const dietCounts = Object.fromEntries(DIET_TYPES.map((t) => [t.id, dishes.filter(t.test).length]));
  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    const dietTest = DIET_TYPES.find((t) => t.id === diet)?.test || (() => true);
    const list = dishes.filter((d) => {
      if (category !== "all" && d.categoryId !== category && d.category !== category) return false;
      if (!dietTest(d) || d.price < price[0] || d.price > price[1]) return false;
      return !q || `${d.name} ${d.desc} ${d.category}`.toLowerCase().includes(q);
    });
    return [...list].sort((a, b) => sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : sort === "rating" ? b.rating - a.rating : Number(b.popular) - Number(a.popular));
  }, [category, dishes, diet, price, debouncedQuery, sort]);
  const sig = JSON.stringify([category, query, diet, sort, price]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = pageState.sig === sig ? Math.min(pageState.page, totalPages) : 1;
  const setPage = useCallback((next) => setPageState({ page: next, sig }), [sig]);
  const pageItems = useMemo(() => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), [filtered, page]);
  const reset = () => { setCategory("all"); setQuery(""); setDiet("all"); setSort("popular"); setPrice([0, priceMax]); };
  return { category, setCategory, query, setQuery, diet, setDiet, sort, setSort, price, setPrice, filtering: Boolean(query || diet !== "all" || sort !== "popular" || priceChanged), filtered, allDishes: dishes, sections: [], reset, page, setPage, totalPages, pageItems, pageSize: PAGE_SIZE, categories, dietCounts, priceMax, isLoading: menuQuery.isLoading, isError: menuQuery.isError };
}
