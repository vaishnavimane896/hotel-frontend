/**
 * Menu API hooks — dishes and categories.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const menuKeys = {
  all: ["menu"],
  lists: () => [...menuKeys.all, "list"],
  list: (params) => [...menuKeys.lists(), params],
  categories: () => [...menuKeys.all, "categories"],
  dish: (id) => [...menuKeys.all, id],
};

/* ---------- Queries ---------- */

export function useMenuItems(params = {}) {
  return useQuery({
    queryKey: menuKeys.list(params),
    queryFn: () => api.get("/menu", { params }),
  });
}

export function useMenuCategories() {
  return useQuery({
    queryKey: menuKeys.categories(),
    queryFn: () => api.get("/menu/categories"),
  });
}

// Customer-facing endpoints. The `/menu` routes require owner dashboard permissions.
export function usePublicMenuItems(params = {}) {
  return useQuery({
    queryKey: [...menuKeys.all, "public-list", params],
    queryFn: () => api.get("/public/menu", { params }),
  });
}

export function usePublicMenuCategories() {
  return useQuery({
    queryKey: [...menuKeys.all, "public-categories"],
    queryFn: () => api.get("/public/menu/categories"),
  });
}

export function useMenuItem(id) {
  return useQuery({
    queryKey: menuKeys.dish(id),
    queryFn: () => api.get(`/menu/${id}`),
    enabled: Boolean(id),
  });
}

/* ---------- Mutations ---------- */

export function useCreateDish() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => api.post("/menu", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: menuKeys.all });
      qc.invalidateQueries({ queryKey: ["public", "menu"] });
    },
  });
}

export function useUpdateDish() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }) => api.patch(`/menu/${id}`, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: menuKeys.all });
      qc.invalidateQueries({ queryKey: menuKeys.dish(id) });
      qc.invalidateQueries({ queryKey: ["public", "menu"] });
    },
  });
}

export function useSetDishAvailability() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isAvailable }) => api.patch(`/menu/${id}/availability`, { isAvailable }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: menuKeys.all });
      qc.invalidateQueries({ queryKey: ["public", "menu"] });
    },
  });
}

export function useDeleteDish() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => api.delete(`/menu/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: menuKeys.all });
      qc.invalidateQueries({ queryKey: ["public", "menu"] });
    },
  });
}

export function useBulkMenuAction() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => api.post("/menu/bulk", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: menuKeys.all });
      qc.invalidateQueries({ queryKey: ["public", "menu"] });
    },
  });
}

export function useImportMenuCsv() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (rows) => api.post("/menu/import", { rows }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: menuKeys.all });
      qc.invalidateQueries({ queryKey: ["public", "menu"] });
    },
  });
}

/* ---------- Category mutations ---------- */

export function useCreateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => api.post("/menu/categories", data),
    onSuccess: () => qc.invalidateQueries({ queryKey: menuKeys.categories() }),
  });
}

export function useUpdateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }) => api.patch(`/menu/categories/${id}`, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: menuKeys.categories() }),
  });
}

export function useDeleteCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => api.delete(`/menu/categories/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: menuKeys.categories() }),
  });
}
