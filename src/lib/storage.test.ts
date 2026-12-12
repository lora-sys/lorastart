import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import { readItem, storageKeys, writeItem } from "./storage";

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
  it("falls back instead of throwing when localStorage is unavailable", () => {
    vi.stubGlobal("localStorage", brokenStorage());

    expect(readItem(storageKeys.name, "lora")).toBe("lora");
    expect(() => writeItem(storageKeys.name, "mochi")).not.toThrow();
  });
});
