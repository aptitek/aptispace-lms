import { describe, expect, test } from "vitest";
import {
  GOOGLE_FONTS_HREF,
  GOOGLE_FONTS_LINK_ID,
  loadBrandFonts,
  MILKSHAKE_FONT_URL,
} from "./font-loader";

describe("loadBrandFonts", () => {
  test("dynamically injects non-blocking Google Fonts stylesheet once per document and degrades safely without FontFace", () => {
    const doc = document.implementation.createHTMLDocument("font-test");

    expect(loadBrandFonts(null)).toBe(false);
    expect(loadBrandFonts(doc)).toBe(true);
    expect(loadBrandFonts(doc)).toBe(false);

    const links = doc.head.querySelectorAll(
      `link[data-font-id="${GOOGLE_FONTS_LINK_ID}"]`,
    );
    expect(links.length).toBe(1);
    expect(links[0]?.getAttribute("rel")).toBe("stylesheet");
    expect(links[0]?.getAttribute("href")).toBe(GOOGLE_FONTS_HREF);
    expect(MILKSHAKE_FONT_URL).toBe("/fonts/milkshake.ttf");
  });
});
