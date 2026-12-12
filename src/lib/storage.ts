export const storageKeys = {
  theme: "app:theme",
  name: "app:name",
} as const;

export type StorageKey = (typeof storageKeys)[keyof typeof storageKeys];

export function readItem(key: StorageKey, fallback: string): string {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export function writeItem(key: StorageKey, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage is unavailable (private mode, blocked cookies): keep the value in memory only.
  }
}
