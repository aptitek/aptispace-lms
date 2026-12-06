import { describe, expect, test } from "vitest";
import {
  calculateIcaoCheckDigit,
  generateTd1Mrz,
  validateTd1Mrz,
} from "./icao9303";

describe("ICAO 9303 TD-1 MRZ generator and validator", () => {
  test("computes deterministic ICAO 9303 check digits", () => {
    expect(calculateIcaoCheckDigit("520727")).toBe("3");
    expect(calculateIcaoCheckDigit("D23145890")).toBe("7");
    expect(calculateIcaoCheckDigit("<<<")).toBe("0");
  });

  test("generates valid 3x30 TD-1 MRZ lines and normalizes diacritics", () => {
    const { lines } = generateTd1Mrz({
      documentCode: "I",
      issuingState: "APT",
      documentNumber: "0942",
      birthDate: "000101",
      sex: "X",
      expiryDate: "300828",
      nationality: "APT",
      surname: "Lévêque",
      givenNames: "Élodie",
    });

    const first = lines[0] ?? "";
    const third = lines[2] ?? "";
    expect(lines).toHaveLength(3);
    expect(first).toHaveLength(30);
    expect(lines[1]).toHaveLength(30);
    expect(third).toHaveLength(30);
    expect(first.startsWith("I<APT0942")).toBe(true);
    expect(third.startsWith("LEVEQUE<<ELODIE")).toBe(true);

    const validation = validateTd1Mrz(lines);
    expect(validation.isValid).toBe(true);
    expect(validation.errors).toEqual([]);
  });

  test("rejects malformed line lengths and tampered check digits", () => {
    const shortRes = validateTd1Mrz(["SHORT", "SHORT", "SHORT"]);
    expect(shortRes.isValid).toBe(false);
    expect(shortRes.errors[0]).toContain("30 characters");

    const { lines } = generateTd1Mrz({
      documentNumber: "1234",
      surname: "DOE",
      givenNames: "JANE",
    });
    const baseLine0 = lines[0] ?? "";
    const badCheck = baseLine0[14] === "9" ? "0" : "9";
    const tamperedLine1 = `${baseLine0.slice(0, 14)}${badCheck}${baseLine0.slice(15)}`;
    const tamperedRes = validateTd1Mrz([
      tamperedLine1,
      lines[1] ?? "",
      lines[2] ?? "",
    ]);
    expect(tamperedRes.isValid).toBe(false);
    expect(tamperedRes.errors).toContain("Document number check digit mismatch");
  });
});
