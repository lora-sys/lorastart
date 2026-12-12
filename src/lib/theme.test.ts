import { describe, expect, it } from "vite-plus/test";
import indexHtml from "../../index.html?raw";
import { storageKeys } from "./storage";

describe("pre-paint script", () => {
  it("reads the same theme key as the app", () => {
    expect(indexHtml).toContain(storageKeys.theme);
  });
});
