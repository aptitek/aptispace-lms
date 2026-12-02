import { expect, test } from "vitest";
import { formatTitle, t } from "../src/index";

test("trims surrounding whitespace and resolves i18n keys", () => {
  expect(formatTitle("   Astro ")).toBe("Astro");
  expect(formatTitle("   ")).toBe("Garde-fou App");
  expect(t("app.title")).toBe("app.title");
  expect(t("app.cta")).toBe("app.cta");
  expect(t("app.logo_alt")).toBe("app.logo_alt");
});
