/**
 * Tables API hooks — tables, sections, decor, layout settings.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const tableKeys = {
  all: ["tables"],
  lists: () => [...tableKeys.all, "list"],
  list: (params) => [...tableKeys.lists(), params],
  table: (id) => [...tableKeys.all, id],
  floor: () => [...tableKeys.all, "floor"],
  sections: () => [...tableKeys.all, "sections"],
  decor: () => [...tableKeys.all, "decor"],
  settings: () => [...tableKeys.all, "settings"],
};

/* ---------- Queries ---------- */

export function useTables(params = {}) {
  return useQuery({
    queryKey: tableKeys.list(params),
    queryFn: () => api.get("/tables", { params }),
  });
}

export function useTable(id) {
  return useQuery({
    queryKey: tableKeys.table(id),
    queryFn: () => api.get(`/tables/${id}`),
    enabled: Boolean(id),
  });
}

export function useFloor() {
  return useQuery({
    queryKey: tableKeys.floor(),
    queryFn: () => api.get("/tables/floor"),
    refetchInterval: 30_000, // live refresh for floor plan
  });
}

export function useTableSections() {
  return useQuery({
    queryKey: tableKeys.sections(),
    queryFn: () => api.get("/tables/sections"),
  });
}

export function useDecorItems() {
  return useQuery({
    queryKey: tableKeys.decor(),
    queryFn: () => api.get("/tables/decor"),
  });
}

export function useTableLayoutSettings() {
  return useQuery({
    queryKey: tableKeys.settings(),
    queryFn: () => api.get("/tables/settings"),
  });
}

/* ---------- Mutations ---------- */

export function useCreateTable() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => api.post("/tables", data),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.all }),
  });
}

export function useUpdateTable() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }) => api.patch(`/tables/${id}`, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.all }),
  });
}

export function useSetTableStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) => api.patch(`/tables/${id}/status`, { status }),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.all }),
  });
}

export function useSetTablePosition() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...pos }) => api.patch(`/tables/${id}/position`, pos),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.floor() }),
  });
}

export function useSaveTablePositions() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (positions) => api.put("/tables/positions", positions),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.floor() }),
  });
}

export function useDeleteTable() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => api.delete(`/tables/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.all }),
  });
}

export function useClearFloor() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (scope) => api.post("/tables/clear", { scope }),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.all }),
  });
}

export function useCreateSection() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => api.post("/tables/sections", data),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.sections() }),
  });
}

export function useUpdateSection() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }) => api.patch(`/tables/sections/${id}`, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.sections() }),
  });
}

export function useDeleteSection() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => api.delete(`/tables/sections/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.sections() }),
  });
}

export function useCreateDecor() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => api.post("/tables/decor", data),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.decor() }),
  });
}

export function useUpdateDecor() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...data }) => api.patch(`/tables/decor/${id}`, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.decor() }),
  });
}

export function useDeleteDecor() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => api.delete(`/tables/decor/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.decor() }),
  });
}

export function useSaveTableLayoutSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => api.put("/tables/settings", data),
    onSuccess: () => qc.invalidateQueries({ queryKey: tableKeys.settings() }),
  });
}
