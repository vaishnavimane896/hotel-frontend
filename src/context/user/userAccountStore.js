import { create } from "zustand";
import { persist } from "zustand/middleware";
import { SEED_METHODS } from "@/data/user/userPaymentsData";
import {
  DEFAULT_APPEARANCE, DEFAULT_LANGUAGE, DEFAULT_NOTIFICATIONS, DEFAULT_PRIVACY, DEFAULT_PROFILE,
} from "@/data/user/userSettingsData";

/**
 * Account-level state for the customer dashboard: saved payment methods and settings.
 * Persisted to localStorage so the pages feel real before a backend exists.
 * Toasts go through `useUserStore.getState().showToast(...)` (see userDashboardStore).
 */
export const useAccountStore = create(
  persist(
    (set) => ({
      methods: SEED_METHODS,
      codEnabled: false,
      profile: DEFAULT_PROFILE,
      hydrateFromUser: (user) => set((s) => ({ profile: {
        ...s.profile,
        fullName: [user?.firstName, user?.lastName].filter(Boolean).join(" "),
        email: user?.email || "",
        phone: user?.phone || "",
        dob: user?.dob || "",
        gender: user?.gender || "",
        location: user?.location || "",
        avatar: user?.avatar || "",
        memberSince: user?.memberSince || user?.createdAt || "",
        accountType: user?.role === "customer" ? "Customer" : user?.role || "Customer",
        emailVerified: Boolean(user?.emailVerified),
        phoneVerified: Boolean(user?.phone),
      } })),
      notifications: DEFAULT_NOTIFICATIONS,
      privacy: DEFAULT_PRIVACY,
      appearance: DEFAULT_APPEARANCE,
      language: DEFAULT_LANGUAGE,
      twoFactor: false,
      channels: { email: true, sms: true },
      addresses: [],
      readIds: [], // notification ids the user has read
      dismissedIds: [], // notification ids the user deleted

      /* ------------------------------ payments ------------------------------ */
      addMethod: (method) =>
        set((s) => {
          const id = `pm-${Date.now()}`;
          const next = { ...method, id, isDefault: s.methods.length === 0 };
          return { methods: [...s.methods, next] };
        }),
      removeMethod: (id) =>
        set((s) => {
          const left = s.methods.filter((m) => m.id !== id);
          // keep exactly one default when anything is left
          if (left.length && !left.some((m) => m.isDefault)) left[0] = { ...left[0], isDefault: true };
          return { methods: left };
        }),
      setDefaultMethod: (id) => set((s) => ({ methods: s.methods.map((m) => ({ ...m, isDefault: m.id === id })) })),
      setCod: (codEnabled) => set({ codEnabled }),

      /* ------------------------------ settings ------------------------------ */
      saveProfile: (patch) => set((s) => ({ profile: { ...s.profile, ...patch } })),
      setNotification: (id, value) => set((s) => ({ notifications: { ...s.notifications, [id]: value } })),
      setPrivacy: (id, value) => set((s) => ({ privacy: { ...s.privacy, [id]: value } })),
      setAppearance: (patch) => set((s) => ({ appearance: { ...s.appearance, ...patch } })),
      setChannel: (id, value) => set((s) => ({ channels: { ...s.channels, [id]: value } })),

      /* ----------------------------- addresses ----------------------------- */
      saveAddress: (addr) =>
        set((s) => {
          const exists = s.addresses.some((a) => a.id === addr.id);
          let list = exists ? s.addresses.map((a) => (a.id === addr.id ? addr : a)) : [...s.addresses, addr];
          if (addr.isDefault) list = list.map((a) => ({ ...a, isDefault: a.id === addr.id }));
          if (!list.some((a) => a.isDefault) && list.length) list[0] = { ...list[0], isDefault: true };
          return { addresses: list };
        }),
      removeAddress: (id) =>
        set((s) => {
          const left = s.addresses.filter((a) => a.id !== id);
          if (left.length && !left.some((a) => a.isDefault)) left[0] = { ...left[0], isDefault: true };
          return { addresses: left };
        }),

      /* --------------------------- notifications --------------------------- */
      markRead: (id) => set((s) => (s.readIds.includes(id) ? s : { readIds: [...s.readIds, id] })),
      markUnread: (id) => set((s) => ({ readIds: s.readIds.filter((x) => x !== id) })),
      markAllRead: (ids) => set((s) => ({ readIds: [...new Set([...s.readIds, ...ids])] })),
      dismissNotification: (id) => set((s) => ({ dismissedIds: [...s.dismissedIds, id] })),
      restoreNotifications: () => set({ dismissedIds: [] }),

      resetForLogout: () => set({ profile: DEFAULT_PROFILE, methods: SEED_METHODS, addresses: [], readIds: [], dismissedIds: [] }),
      setTwoFactor: (twoFactor) => set({ twoFactor }),
      setLanguage: (patch) => set((s) => ({ language: { ...s.language, ...patch } })),
    }),
    {
      name: "dineflow:user-account:v1",
      version: 4,
      // v4: demo profile / seeded notification ids removed. Old browsers keep only what the customer really saved.
      migrate: (state, version) => {
        if (!state || version >= 4) return state;
        return { ...state, profile: DEFAULT_PROFILE, readIds: [], dismissedIds: [] };
      },
    },
  ),
);
