/**
 * The restaurant's own profile.
 *  - useRestaurantInfo(): public website (name, phone, address, hours) - no login needed.
 *  - useRestaurantProfile() / useUpdateRestaurant(): owner dashboard.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export const restaurantKeys = { public: ["public", "restaurant"], owner: ["restaurant"] };

export function useRestaurantInfo() {
  return useQuery({
    queryKey: restaurantKeys.public,
    queryFn: () => api.get("/public/restaurant"),
    staleTime: 5 * 60_000,
  });
}

export function useRestaurantProfile() {
  return useQuery({ queryKey: restaurantKeys.owner, queryFn: () => api.get("/restaurant") });
}

export function useUpdateRestaurant() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => api.patch("/restaurant", data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: restaurantKeys.owner });
      qc.invalidateQueries({ queryKey: restaurantKeys.public });
    },
  });
}
