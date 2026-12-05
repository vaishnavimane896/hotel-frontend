import { useEffect, useMemo } from "react";
import { useCustomerMenu } from "@/hooks/useCustomerMenu";
import { useUserStore } from "@/context/user/userDashboardStore";
import { toUiDish } from "@/lib/userData";

/** The live menu as the customer dashboard needs it: a list, a lookup by id, and loading state. */
export default function useUserDishes() {
  const { dishes, isLoading, isError } = useCustomerMenu();
  const list = useMemo(() => dishes.map(toUiDish), [dishes]);
  const byId = useMemo(() => Object.fromEntries(list.map((d) => [d.id, d])), [list]);
  return { dishes: list, byId, isLoading, isError };
}

/** Mount once in the dashboard layout: keeps the cart / favourites store in step with the live menu (and drops dishes that no longer exist). */
export function useSyncMenuToStore() {
  const { dishes, isLoading, isError } = useUserDishes();
  const setMenuItems = useUserStore((s) => s.setMenuItems);
  const pruneFavs = useUserStore((s) => s.pruneFavs);
  useEffect(() => {
    if (isLoading || isError) return;
    setMenuItems(dishes);
    pruneFavs(new Set(dishes.map((d) => d.id)));
  }, [dishes, isLoading, isError, setMenuItems, pruneFavs]);
}
