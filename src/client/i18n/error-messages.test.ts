import { describe, expect, test } from "vitest";
import { APP_ERROR_CODES } from "../../core/errors/app-error";
import { translateAppErrorCode } from "./error-messages";
import { createAppI18n } from "./instance";

describe("translateAppErrorCode", () => {
  test("resolves localized messages in both FR and EN for every AppErrorCode", () => {
    const fr = createAppI18n("fr");
    const en = createAppI18n("en");

    for (const code of APP_ERROR_CODES) {
      const frMsg = translateAppErrorCode(fr.t, code);
      const enMsg = translateAppErrorCode(en.t, code);
      expect(frMsg.length).toBeGreaterThan(3);
      expect(enMsg.length).toBeGreaterThan(3);
    }
  });
});
