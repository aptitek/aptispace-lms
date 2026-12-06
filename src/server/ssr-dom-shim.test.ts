import { describe, expect, test } from "vitest";
import { installSsrDomShim } from "./ssr-dom-shim";

describe("installSsrDomShim", () => {
  test("installs minimal DOM constructors for Lit/M3E SSR on Worker globals and skips when already present", () => {
    const fakeGlobal: Record<string, unknown> = {};

    expect(installSsrDomShim(fakeGlobal)).toBe(true);
    expect(typeof fakeGlobal["HTMLElement"]).toBe("function");
    expect(typeof fakeGlobal["CSSStyleSheet"]).toBe("function");
    expect(typeof fakeGlobal["customElements"]).toBe("object");

    expect(installSsrDomShim(fakeGlobal)).toBe(false);
  });
});
