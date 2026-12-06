import { describe, expect, test } from "vitest";
import {
  cleanDomainName,
  generateEmailFromPattern,
  generateUsernameFromPattern,
  sanitizeNamePart,
  validateFixedDomainEmail,
} from "./email-format";

describe("Onboarding email pattern and fixed-domain security utilities", () => {
  test("sanitizes diacritics and generates pattern-based usernames and emails", () => {
    expect(sanitizeNamePart("Élodie-Claire")).toBe("elodie-claire");
    expect(cleanDomainName("@@Aptitek.IO ")).toBe("aptitek.io");

    expect(
      generateUsernameFromPattern({
        firstName: "Élodie",
        lastName: "Lévêque",
        pattern: "{first}.{last}",
      }),
    ).toBe("elodie.leveque");

    expect(
      generateUsernameFromPattern({
        firstName: "Alex",
        lastName: "Mercer",
        pattern: "{f}{last}",
      }),
    ).toBe("amercer");

    expect(
      generateEmailFromPattern({
        firstName: "Alex",
        lastName: "Mercer",
        usernamePattern: "{first}.{last}",
        domain: "aptitek.io",
      }),
    ).toBe("alex.mercer@aptitek.io");
  });

  test("validates strict fixed-domain emails and rejects tampering", () => {
    const valid = validateFixedDomainEmail(
      "alex.mercer@aptitek.io",
      "aptitek.io",
    );
    expect(valid.isValid).toBe(true);
    expect(valid.fullEmail).toBe("alex.mercer@aptitek.io");

    const wrongDomain = validateFixedDomainEmail(
      "alex.mercer@evil.com",
      "aptitek.io",
    );
    expect(wrongDomain.isValid).toBe(false);

    const multiAt = validateFixedDomainEmail("a@b@aptitek.io", "aptitek.io");
    expect(multiAt.isValid).toBe(false);
  });

  test("validates free-domain emails when no fixed domain is enforced", () => {
    expect(validateFixedDomainEmail("cadet@example.org", "").isValid).toBe(
      true,
    );
    expect(validateFixedDomainEmail("missing-domain", "").isValid).toBe(false);
  });
});
