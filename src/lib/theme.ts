import { useEffect, useSyncExternalStore } from "react";
import { readItem, storageKeys, writeItem } from "./storage";

export type Theme = "light" | "dark";

const systemQuery = "(prefers-color-scheme: dark)";
const listeners = new Set<() => void>();

export function resolveDark(theme: Theme | null, systemDark: boolean): boolean {
  return theme === null ? systemDark : theme === "dark";
}

export function readTheme(): Theme | null {
  const stored = readItem(storageKeys.theme, "");
  return stored === "light" || stored === "dark" ? stored : null;
}

export function setTheme(theme: Theme): void {
  writeItem(storageKeys.theme, theme);
  for (const listener of listeners) listener();
}

function subscribeTheme(onChange: () => void): () => void {
  listeners.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === storageKeys.theme) onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function subscribeSystem(onChange: () => void): () => void {
  const query = matchMedia(systemQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme);
  const systemDark = useSyncExternalStore(subscribeSystem, () => matchMedia(systemQuery).matches);
  const dark = resolveDark(theme, systemDark);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return {
    theme,
    dark,
    setTheme,
    toggle: () => setTheme(dark ? "light" : "dark"),
  };
}
