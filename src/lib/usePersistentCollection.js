import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import useAuthStore from "@/stores/authStore";

const STORAGE_PREFIX = "dineflow:v1:";
const CHANGE_EVENT = "dineflow:collection-change";

// Customer data that must not leak between accounts sharing one browser.
const PER_ACCOUNT = new Set(["user-cart", "user-orders", "user-bookings", "user-wishlist", "user-profile"]);
const scopedName = (collection, accountId) => (accountId && PER_ACCOUNT.has(collection) ? `${collection}:${accountId}` : collection);

function storageKey(collection) {
  return `${STORAGE_PREFIX}${collection}`;
}

function readCollection(collection, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const serialized = window.localStorage.getItem(storageKey(collection));
    if (serialized === null) return fallback;
    const parsed = JSON.parse(serialized);
    return parsed && typeof parsed === "object" ? parsed : fallback;
  } catch {
    // Keep the application usable when storage is blocked or a saved value is corrupt.
    return fallback;
  }
}

function writeCollection(collection, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(storageKey(collection), JSON.stringify(value));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { collection } }));
  } catch (error) {
    // Storage quota/private-mode errors should not prevent the current session from working.
    console.warn(`[DineFlow] Could not persist ${collection}; changes remain in memory.`, error);
  }
}

/**
 * Local-first repository adapter for demo data. Components use this hook rather
 * than owning isolated page state. The API intentionally mirrors React state so
 * the persistence adapter can later be replaced by a backend repository.
 */
export function usePersistentCollection(name, initialValue) {
  const accountId = useAuthStore((s) => s.user?.id);
  const collection = scopedName(name, accountId);
  const fallbackRef = useRef(initialValue);
  const [value, setValue] = useState(() => readCollection(collection, initialValue));
  const valueRef = useRef(value);
  useLayoutEffect(() => {
    valueRef.current = value;
  }, [value]);

  // Signing in/out switches the account scope: load that account's data.
  const loadedFor = useRef(collection);
  useLayoutEffect(() => {
    if (loadedFor.current === collection) return;
    loadedFor.current = collection;
    const latest = readCollection(collection, fallbackRef.current);
    valueRef.current = latest;
    setValue(latest);
  }, [collection]);

  useEffect(() => {
    const refresh = (event) => {
      if (event?.detail?.collection && event.detail.collection !== collection) return;
      const latest = readCollection(collection, fallbackRef.current);
      valueRef.current = latest;
      setValue(latest);
    };
    const onStorage = (event) => {
      if (event.key === storageKey(collection) || event.key === null) refresh();
    };
    window.addEventListener(CHANGE_EVENT, refresh);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(CHANGE_EVENT, refresh);
      window.removeEventListener("storage", onStorage);
    };
  }, [collection]);

  const update = useCallback((nextValueOrUpdater) => {
    // Read the latest saved value before applying functional updates so separate
    // mounted modules do not overwrite one another with stale page snapshots.
    const current = readCollection(collection, valueRef.current);
    const nextValue = typeof nextValueOrUpdater === "function"
      ? nextValueOrUpdater(current)
      : nextValueOrUpdater;
    valueRef.current = nextValue;
    setValue(nextValue);
    writeCollection(collection, nextValue);
  }, [collection]);

  return [value, update];
}

export function resetRestaurantDemoData() {
  if (typeof window === "undefined") return;
  try {
    Object.keys(window.localStorage)
      .filter((key) => key.startsWith(STORAGE_PREFIX))
      .forEach((key) => window.localStorage.removeItem(key));
    window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: {} }));
  } catch (error) {
    console.warn("[DineFlow] Could not reset demo data.", error);
  }
}
