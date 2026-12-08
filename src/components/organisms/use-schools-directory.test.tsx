import { act, cleanup, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { DEV_SCHOOLS_CATALOG } from "../../core/schools/catalog";
import {
  useSchoolsDirectoryState,
  useTimelineOrientation,
} from "./use-schools-directory";

afterEach(() => {
  cleanup();
});

describe("useSchoolsDirectoryState & useTimelineOrientation", () => {
  test("manages school/cohort selection, accordion toggles, and notifications", () => {
    const i18n = createAppI18n("en");
    const onNotify = vi.fn();
    const wrapper = ({ children }: { readonly children: ReactNode }) => (
      <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
    );

    const { result } = renderHook(
      () => useSchoolsDirectoryState(DEV_SCHOOLS_CATALOG, onNotify),
      { wrapper },
    );

    expect(result.current.selectedSchool?.id).toBe("school-aptitek");
    expect(result.current.isSchoolsOpen).toBe(true);

    const secondSchool = DEV_SCHOOLS_CATALOG[1];
    if (!secondSchool) throw new Error("Missing second school fixture");

    act(() => {
      result.current.handleSelectSchool(secondSchool);
    });
    expect(result.current.selectedSchool?.id).toBe(secondSchool.id);
    expect(onNotify).toHaveBeenCalledWith({
      id: "school-selected",
      message: "School selected: Nova Tech Institute",
    });

    act(() => {
      result.current.toggleSchools();
    });
    expect(result.current.isSchoolsOpen).toBe(false);
  });

  test("defaults timeline orientation to horizontal on wide viewports", () => {
    const { result } = renderHook(() => useTimelineOrientation());
    expect(result.current).toBe("horizontal");
  });
});
