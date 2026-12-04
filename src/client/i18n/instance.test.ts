import { describe, expect, test } from "vitest";
import { createAppI18n } from "./instance";

describe("createAppI18n", () => {
  test("initializes synchronous French and English translation dictionaries", async () => {
    const frInstance = createAppI18n("fr");
    expect(frInstance.language).toBe("fr");
    expect(frInstance.t("app.title").length).toBeGreaterThan(0);

    await frInstance.changeLanguage("en");
    expect(frInstance.language).toBe("en");
    expect(frInstance.t("app.title").length).toBeGreaterThan(0);
  });
});
