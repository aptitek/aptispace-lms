import { isValidElement } from "react";
import { describe, expect, test } from "vitest";
import { Layout } from "../app/root";
import routes from "../app/routes";
import { shouldRevalidate } from "../app/routes/_app";

describe("Route manifest, HTML shell & Bootstrap revalidation policy", () => {
  test("declares public, logout, telemetry, avatar, and authenticated route hierarchy", () => {
    expect(routes.length).toBe(5);
    const files = routes.map((r) => r.file);
    expect(files).toContain("routes/_public.tsx");
    expect(files).toContain("routes/logout.ts");
    expect(files).toContain("routes/api.telemetry.ts");
    expect(files).toContain("routes/api.avatars.ts");
    expect(files).toContain("routes/_app.tsx");
  });

  test("builds root HTML Layout shell with Solarized dark and English defaults", () => {
    const element = Layout({ children: "Child" });
    expect(isValidElement(element)).toBe(true);
    expect(element.type).toBe("html");
    expect(element.props.lang).toBe("en");
    expect(element.props["data-color-mode"]).toBe("dark");
  });

  test("blocks _app revalidation on internal GET navigations and allows profile/logout mutations", () => {
    const baseArgs = {
      currentUrl: new URL("https://lms.aptispace.io/"),
      currentParams: {},
      nextUrl: new URL("https://lms.aptispace.io/settings/preferences"),
      nextParams: {},
      defaultShouldRevalidate: true,
    };

    expect(shouldRevalidate(baseArgs)).toBe(false);
    expect(
      shouldRevalidate({
        ...baseArgs,
        formMethod: "PATCH",
        formAction: "/settings/preferences",
      }),
    ).toBe(false);
    expect(
      shouldRevalidate({
        ...baseArgs,
        formMethod: "POST",
        formAction: "/settings/profile",
      }),
    ).toBe(true);
    expect(
      shouldRevalidate({
        ...baseArgs,
        formMethod: "POST",
        formAction: "/logout",
      }),
    ).toBe(true);
  });
});
