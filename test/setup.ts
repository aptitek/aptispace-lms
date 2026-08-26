import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
import i18n from "~/i18n/i18n.config";

// Clean up DOM after each test
afterEach(() => {
  cleanup();
  void i18n.changeLanguage("fr");
});

if (typeof globalThis.ResizeObserver === "undefined") {
  class MockResizeObserver {
    observe = () => {};
    unobserve = () => {};
    disconnect = () => {};
  }
  globalThis.ResizeObserver =
    MockResizeObserver as unknown as typeof ResizeObserver;
}
