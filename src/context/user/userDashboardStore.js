import { create } from "zustand";
import { persist } from "zustand/middleware";

const MAX_QTY = 30;
export const useUserStore = create(
  persist(
    (set, get) => ({
      menuItems: {},
      cart: {},
      favs: [],
      cartOpen: false,
      toast: null,
      setMenuItems: (items) => set({ menuItems: Object.fromEntries(items.map((item) => [item.id || item.code, item])) }),
      openCart: () => set({ cartOpen: true }),
      closeCart: () => set({ cartOpen: false }),
      setCartOpen: (open) => set({ cartOpen: open }),
      showToast: (message, extra = {}) => set({ toast: { id: Date.now() + Math.random(), message, ...extra } }),
      hideToast: () => set({ toast: null }),
      addToCart: (id, qty = 1, { silent = false } = {}) => {
        const dish = get().menuItems[id];
        if (!dish) return;
        set((s) => ({ cart: { ...s.cart, [id]: Math.min(MAX_QTY, (s.cart[id] || 0) + qty) } }));
        if (!silent) get().showToast(`${dish.name} added to cart`, { actionLabel: "View cart", onAction: get().openCart });
      },
      setQty: (id, qty) => set((s) => { const next = { ...s.cart }; if (qty <= 0) delete next[id]; else next[id] = Math.min(MAX_QTY, qty); return { cart: next }; }),
      removeFromCart: (id) => set((s) => { const next = { ...s.cart }; delete next[id]; return { cart: next }; }),
      clearCart: () => set({ cart: {} }),
      resetForLogout: () => set({ cart: {}, favs: [], cartOpen: false }),
      toggleFav: (id) => {
        if (!get().menuItems[id]) return;
        const isFav = get().favs.includes(id);
        set((s) => ({ favs: isFav ? s.favs.filter((x) => x !== id) : [id, ...s.favs] }));
        get().showToast(isFav ? "Removed from favourites" : "Saved to favourites");
      },
      pruneFavs: (validIds) => set((s) => { const next = s.favs.filter((id) => validIds.has(id)); return next.length === s.favs.length ? s : { favs: next }; }),
    }),
    { name: "dineflow:user-dashboard:v3", version: 3, partialize: (s) => ({ cart: s.cart, favs: s.favs }) },
  ),
);
