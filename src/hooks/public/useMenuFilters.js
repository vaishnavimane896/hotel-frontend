import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useCustomerMenu } from "@/hooks/useCustomerMenu";
import { DIET_FILTERS, SORT_OPTIONS, sortDishes } from "@/lib/menuUtils";
import useDebouncedValue from "@/hooks/useDebouncedValue";

const isStar = (d) => d.popular || d.badge === "Chef's Special";

/**
 * Everything the menu page needs: filter state + the filtered, sorted dishes.
 * Dishes and categories come from the owner's menu (useCustomerMenu), so there is nothing to keep in sync.
 * ?q= (search) and ?category= (deep links, header search) are read from the URL.
 */
export function useMenuFilters() {
  const [params] = useSearchParams();
  const urlCategory = params.get("category") || "";
  const urlQuery = params.get("q") ?? "";
  const { dishes: all, categories } = useCustomerMenu();

  const [category, setCategory] = useState(urlCategory || "all");
  const [search, setSearch] = useState(urlQuery);
  const debouncedSearch = useDebouncedValue(search);
  const [diet, setDiet] = useState([]);
  const [priceRange, setPriceRange] = useState(null);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyStars, setOnlyStars] = useState(false);
  const [sort, setSort] = useState("recommended");
  const [view, setView] = useState("grid");

  // Follow URL changes (header search, deep links) without an effect.
  const [seen, setSeen] = useState({ q: urlQuery, c: urlCategory });
  if (seen.q !== urlQuery || seen.c !== urlCategory) {
    setSeen({ q: urlQuery, c: urlCategory });
    if (urlQuery) { setSearch(urlQuery); setCategory("all"); }
    else if (urlCategory) setCategory(urlCategory);
  }

  const activeCategory = category === "all" || categories.some((c) => c.id === category) ? category : "all";

  const bounds = useMemo(() => {
    if (!all.length) return [0, 100];
    const prices = all.map((d) => d.price);
    return [Math.floor(Math.min(...prices) / 10) * 10, Math.ceil(Math.max(...prices) / 10) * 10];
  }, [all]);
  const price = useMemo(
    () => (priceRange ? [Math.max(bounds[0], priceRange[0]), Math.min(bounds[1], priceRange[1])] : bounds),
    [priceRange, bounds],
  );
  const priceActive = price[0] !== bounds[0] || price[1] !== bounds[1];
  const setPrice = useCallback((v) => setPriceRange(v[0] <= bounds[0] && v[1] >= bounds[1] ? null : v), [bounds]);

  const dietOptions = useMemo(() => DIET_FILTERS.filter((o) => all.some(o.test)), [all]);
  const toggleDiet = useCallback((id) => setDiet((cur) => (cur.includes(id) ? cur.filter((d) => d !== id) : [...cur, id])), []);

  const counts = useMemo(() => {
    const c = { all: all.length };
    all.forEach((d) => { c[d.category] = (c[d.category] ?? 0) + 1; });
    return c;
  }, [all]);

  const dishes = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    const tests = diet.map((id) => DIET_FILTERS.find((o) => o.id === id)?.test).filter(Boolean);
    const list = all.filter((d) => {
      if (activeCategory !== "all" && d.category !== activeCategory) return false;
      if (q && !`${d.name} ${d.description} ${d.categoryName} ${d.labels.join(" ")}`.toLowerCase().includes(q)) return false;
      if (d.price < price[0] || d.price > price[1]) return false;
      if (onlyAvailable && !d.available) return false;
      if (onlyStars && !isStar(d)) return false;
      if (tests.length && !tests.every((t) => t(d))) return false;
      return true;
    });
    return sortDishes(list, sort);
  }, [all, activeCategory, debouncedSearch, price, onlyAvailable, onlyStars, diet, sort]);

  const clearAll = useCallback(() => {
    setSearch(""); setDiet([]); setPriceRange(null); setOnlyAvailable(false); setOnlyStars(false);
  }, []);

  // Removable chips shown above the grid.
  const activeFilters = [
    search.trim() && { id: "q", label: `“${search.trim()}”`, clear: () => setSearch("") },
    ...diet.map((id) => ({ id, label: DIET_FILTERS.find((o) => o.id === id)?.label ?? id, clear: () => toggleDiet(id) })),
    priceActive && { id: "price", label: `₹${price[0]} – ₹${price[1]}`, clear: () => setPriceRange(null) },
    onlyAvailable && { id: "avail", label: "Available only", clear: () => setOnlyAvailable(false) },
    onlyStars && { id: "stars", label: "Popular & chef's picks", clear: () => setOnlyStars(false) },
  ].filter(Boolean);

  return {
    all, categories, counts, category: activeCategory, setCategory, search, setSearch,
    diet, dietOptions, toggleDiet, price, bounds, setPrice, onlyAvailable, setOnlyAvailable, onlyStars, setOnlyStars,
    sort, setSort, sortOptions: SORT_OPTIONS, view, setView, dishes, activeFilters, clearAll,
  };
}
