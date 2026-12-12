import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { readItem, storageKeys, writeItem } from "./storage";

function memoryStorage() {
  const items = new Map<string, string>();
  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
  };
}

function brokenStorage() {
  const deny = () => {
    throw new Error("storage is unavailable");
  };
  return { getItem: deny, setItem: deny };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("storage", () => {
  it("returns the fallback for a key that was never written", () => {
    vi.stubGlobal("localStorage", memoryStorage());

    expect(readItem(storageKeys.name, "lora")).toBe("lora");
  });

  it("reads back what it wrote", () => {
    vi.stubGlobal("localStorage", memoryStorage());

    writeItem(storageKeys.name, "mochi");

    expect(readItem(storageKeys.name, "lora")).toBe("mochi");
  });

  it("falls back instead of throwing when localStorage is unavailable", () => {
    vi.stubGlobal("localStorage", brokenStorage());

    expect(readItem(storageKeys.name, "lora")).toBe("lora");
    expect(() => writeItem(storageKeys.name, "mochi")).not.toThrow();
  });
});
