import { describe, expect, test } from "vitest";
import { hashPassword, verifyPassword } from "./password";

describe("PBKDF2-SHA256 Worker-safe password hashing", () => {
  test("hashes passwords with random salts and verifies matching vs wrong passwords", async () => {
    const h1 = await hashPassword("AstronautPass#2026", 15_000);
    const h2 = await hashPassword("AstronautPass#2026", 15_000);

    expect(h1.startsWith("$pbkdf2-sha256$i=15000$")).toBe(true);
    expect(h1).not.toBe(h2);
    expect(await verifyPassword("AstronautPass#2026", h1)).toBe(true);
    expect(await verifyPassword("WrongPassword#2026", h1)).toBe(false);
    expect(await verifyPassword("", h1)).toBe(false);
  });

  test("rejects malformed or out-of-bounds PHC strings", async () => {
    expect(await verifyPassword("pass1234", null)).toBe(false);
    expect(await verifyPassword("pass1234", "$other$i=10000$aa$bb")).toBe(false);
    expect(await verifyPassword("pass1234", "$pbkdf2-sha256$i=5$aa$bb")).toBe(
      false,
    );
    expect(
      await verifyPassword("pass1234", "$pbkdf2-sha256$i=15000$bad$$$bad"),
    ).toBe(false);
  });
});
