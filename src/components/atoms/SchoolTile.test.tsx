import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { DEV_SCHOOLS_CATALOG } from "../../core/schools/catalog";
import { SchoolTile } from "./SchoolTile";

afterEach(() => {
  cleanup();
});

describe("SchoolTile", () => {
  test("renders only logo when available and falls back to school name on image error", () => {
    const i18n = createAppI18n("en");
    const onSelect = vi.fn();
    const school = DEV_SCHOOLS_CATALOG[0];
    if (!school) throw new Error("Missing dev school fixture");

    render(
      <I18nextProvider i18n={i18n}>
        <SchoolTile school={school} selected={true} onSelect={onSelect} />
      </I18nextProvider>,
    );

    const tile = screen.getByTestId(`school-tile-${school.id}`);
    expect(tile.getAttribute("aria-pressed")).toBe("true");
    expect(tile.textContent).toBe("");
    const img = screen.getByAltText(`${school.name} logo`);
    expect(img.getAttribute("src")).toBe("/aptitek-logo.svg");

    fireEvent.error(img);
    expect(screen.getByTestId(`school-fallback-${school.id}`).textContent).toBe(
      school.name,
    );

    fireEvent.click(tile);
    expect(onSelect).toHaveBeenCalledWith(school);
  });

  test("renders only school name when no logoUrl is provided", () => {
    const i18n = createAppI18n("en");
    const school = DEV_SCHOOLS_CATALOG[1];
    if (!school) throw new Error("Missing fallback dev school fixture");

    render(
      <I18nextProvider i18n={i18n}>
        <SchoolTile school={school} selected={false} onSelect={vi.fn()} />
      </I18nextProvider>,
    );

    expect(screen.getByTestId(`school-fallback-${school.id}`).textContent).toBe(
      school.name,
    );
  });
});
