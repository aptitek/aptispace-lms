import { describe, expect, test } from "vitest";
import { installElementInternalsPolyfill } from "./dom-polyfills";

describe("installElementInternalsPolyfill", () => {
  test("installs attachInternals when missing and skips when already present", () => {
    const fakeProto: { attachInternals?: () => { checkValidity: () => boolean } } =
      {};
    expect(installElementInternalsPolyfill(fakeProto)).toBe(true);
    expect(fakeProto.attachInternals?.().checkValidity()).toBe(true);
    expect(installElementInternalsPolyfill(fakeProto)).toBe(false);
    expect(installElementInternalsPolyfill(undefined)).toBe(false);
  });
});
