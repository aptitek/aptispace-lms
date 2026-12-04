import { describe, expect, test } from "vitest";
import { BreadcrumbRingBuffer, sanitizeBreadcrumbLabel } from "./breadcrumbs";

describe("BreadcrumbRingBuffer (capacity 20 & PII scrubbing)", () => {
  test("scrubs emails, query strings, and tokens from breadcrumb labels", () => {
    expect(
      sanitizeBreadcrumbLabel(
        "Navigate /login?token=secret123 for alice@aptispace.edu",
      ),
    ).toBe("Navigate /login for [redacted-email]");
    expect(
      sanitizeBreadcrumbLabel("Auth header abcdefghijklmnopqrstuvwxyz123456"),
    ).toBe("Auth header [redacted-token]");
  });

  test("retains only the 20 most recent breadcrumbs in FIFO ring order", () => {
    const buffer = new BreadcrumbRingBuffer(20);
    for (let i = 1; i <= 25; i += 1) {
      buffer.push("navigation", `/step-${i}`, i * 100);
    }

    const snap = buffer.snapshot();
    expect(snap).toHaveLength(20);
    expect(snap[0]?.label).toBe("/step-6");
    expect(snap[19]?.label).toBe("/step-25");

    buffer.clear();
    expect(buffer.snapshot()).toEqual([]);
  });
});
