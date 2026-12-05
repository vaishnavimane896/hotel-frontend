import { normalize } from "@/components/pages/owner/menu/menuModuleUtils";
import {
  useCreateDish,
  useDeleteDish,
  useImportMenuCsv,
  useMenuCategories,
  useMenuItems,
  useSetDishAvailability,
  useUpdateDish,
} from "@/api/menuApi";
import { useMemo } from "react";

export default function useMenuData() {
  const { data: dishData, isLoading, isError, error: loadError, refetch } = useMenuItems();
  const { data: categoryData } = useMenuCategories();
  const createDish = useCreateDish();
  const updateDish = useUpdateDish();
  const setAvailability = useSetDishAvailability();
  const deleteDish = useDeleteDish();
  const importCsv = useImportMenuCsv();
  const items = useMemo(() => (dishData || []).map(normalize), [dishData]);

  return {
    isLoading,
    isError,
    loadError,
    refetch,
    categoryData,
    createDish,
    updateDish,
    setAvailability,
    deleteDish,
    importCsv,
    items,
  };
}
