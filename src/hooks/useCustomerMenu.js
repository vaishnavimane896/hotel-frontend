import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { buildCategories, toCustomerDishes } from "@/lib/menuUtils";

/**
 * The customer's view of the owner's menu, loaded from the public API (no login needed).
 * Dishes the owner adds, reprices or marks unavailable show up here after the next refetch.
 */
export function useCustomerMenu() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["public", "menu"],
    queryFn: () => api.get("/public/menu"),
    staleTime: 60 * 1000,
  });
  const dishes = useMemo(() => toCustomerDishes(data || []), [data]);
  const categories = useMemo(() => buildCategories(dishes), [dishes]);
  const byId = useMemo(() => new Map(dishes.map((d) => [d.id, d])), [dishes]);
  return { dishes, categories, byId, getDish: (id) => byId.get(id), isLoading, isError, refetch };
}
