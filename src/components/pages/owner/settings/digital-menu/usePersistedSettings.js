import React from "react";
import { usePersistentCollection } from "@/lib/usePersistentCollection";

export function usePersistedSetting(key, initialValue) {
  const [stored, setStored] = usePersistentCollection(`digital-menu:${key}`, { value: initialValue });
  const value = stored && Object.prototype.hasOwnProperty.call(stored, "value") ? stored.value : initialValue;
  const setValue = React.useCallback((next) => {
    setStored((previous) => ({
      value: typeof next === "function" ? next(previous?.value ?? initialValue) : next,
    }));
  }, [initialValue, setStored]);
  return [value, setValue];
}

export function usePersistedSettings(key, initialValue) {
  const [settings, setSettings] = usePersistentCollection(`digital-menu:${key}`, initialValue);
  const set = React.useCallback((field) => (next) => {
    setSettings((previous) => ({
      ...previous,
      [field]: typeof next === "function" ? next(previous[field]) : next,
    }));
  }, [setSettings]);
  return [settings, set];
}
