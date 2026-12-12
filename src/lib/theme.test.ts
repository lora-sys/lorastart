import { afterEach, describe, expect, it, vi } from "vite-plus/test";
import indexHtml from "../../index.html?raw";
import { readTheme, resolveDark } from "./theme";
import { storageKeys } from "./storage";

function storageWith(theme: string) {
  return {
    getItem: (key: string) => (key === storageKeys.theme ? theme : null),
    setItem: () => {},
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("resolveDark", () => {
  it("honours an explicit theme", () => {
    expect(resolveDark("dark", false)).toBe(true);
    expect(resolveDark("light", true)).toBe(false);
  });

  it("follows the system when nothing is stored", () => {
    expect(resolveDark(null, true)).toBe(true);
    expect(resolveDark(null, false)).toBe(false);
  });
});

describe("readTheme", () => {
  it("accepts the two stored values", () => {
    vi.stubGlobal("localStorage", storageWith("dark"));
    expect(readTheme()).toBe("dark");
  });

  it("ignores an unknown stored value", () => {
    vi.stubGlobal("localStorage", storageWith("blue"));
    expect(readTheme()).toBeNull();
  });
});

describe("pre-paint script", () => {
  it("reads the same theme key as the app", () => {
    expect(indexHtml).toContain(storageKeys.theme);
  });
});
