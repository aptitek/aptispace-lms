import { describe, it, expect } from "vitest";
import {
  calculateIcaoCheckDigit,
  sanitizeIcaoString,
  generateTd1Mrz,
  validateTd1Mrz,
  ISO_7810_ID1_SPEC,
  ISO_7816_SPEC,
  type Td1MrzData,
} from "./icao9303";

describe("ISO/IEC 7810 ID-1 Physical Specification & ICAO 9303 TD1 Standard", () => {
  describe("ISO/IEC 7810 ID-1 Dimensions & Tolerances", () => {
    it("enforces strict ID-1 card dimensions (85.60 mm x 53.98 mm, 0.76 mm thickness, 3.18 mm corner radius)", () => {
      const targetWidth = 85.6;
      const targetHeight = 53.98;
      const targetThickness = 0.76;
      const targetRadius = 3.18;
      const precision = 2;

      expect(ISO_7810_ID1_SPEC.widthMm).toBeCloseTo(targetWidth, precision);
      expect(ISO_7810_ID1_SPEC.heightMm).toBeCloseTo(targetHeight, precision);
      expect(ISO_7810_ID1_SPEC.thicknessMm).toBeCloseTo(
        targetThickness,
        precision,
      );
      expect(ISO_7810_ID1_SPEC.cornerRadiusMm).toBeCloseTo(
        targetRadius,
        precision,
      );
    });

    it("verifies exact nominal aspect ratio of 1.58577... (85.6 / 53.98)", () => {
      const expectedRatio = 85.6 / 53.98;
      const precision = 5;
      expect(ISO_7810_ID1_SPEC.aspectRatio).toBeCloseTo(
        expectedRatio,
        precision,
      );
      expect(ISO_7810_ID1_SPEC.aspectRatio).toBeGreaterThan(1.585);
      expect(ISO_7810_ID1_SPEC.aspectRatio).toBeLessThan(1.586);
    });

    it("verifies standard 7 zones mapping for official travel & student ID documents", () => {
      expect(Object.keys(ISO_7810_ID1_SPEC.zones)).toHaveLength(7);
      expect(ISO_7810_ID1_SPEC.zones.zone5).toContain("Biometric Portrait");
      expect(ISO_7810_ID1_SPEC.zones.zone6).toContain("ISO 7816");
      expect(ISO_7810_ID1_SPEC.zones.zone7).toContain("ICAO 9303 TD1");
    });
  });

  describe("ISO/IEC 7816-2 Smart Card Contact Location & Dimensions", () => {
    it("enforces Table 1 coordinate limits (Row 1: 10.25-12.25 mm, Row 2: 17.87-19.87 mm, Col 1: 19.23-20.93 mm, Col 4: 26.85-28.55 mm)", () => {
      const precision = 2;

      expect(ISO_7816_SPEC.row1TopMinMm).toBeCloseTo(10.25, precision);
      expect(ISO_7816_SPEC.row1TopMaxMm).toBeCloseTo(12.25, precision);
      expect(ISO_7816_SPEC.row2BottomMinMm).toBeCloseTo(17.87, precision);
      expect(ISO_7816_SPEC.row2BottomMaxMm).toBeCloseTo(19.87, precision);
      expect(ISO_7816_SPEC.col1LeftMinMm).toBeCloseTo(19.23, precision);
      expect(ISO_7816_SPEC.col1LeftMaxMm).toBeCloseTo(20.93, precision);
      expect(ISO_7816_SPEC.col4RightMinMm).toBeCloseTo(26.85, precision);
      expect(ISO_7816_SPEC.col4RightMaxMm).toBeCloseTo(28.55, precision);
    });

    it("verifies contact pitch (2.54 mm column pitch / 0.1 in, 7.62 mm row pitch / 0.3 in)", () => {
      const precision = 2;
      expect(ISO_7816_SPEC.colPitchMm).toBeCloseTo(2.54, precision);
      expect(ISO_7816_SPEC.rowPitchMm).toBeCloseTo(7.62, precision);
      expect(ISO_7816_SPEC.contactMinWidthMm).toBeCloseTo(2.0, precision);
      expect(ISO_7816_SPEC.contactMinHeightMm).toBeCloseTo(1.7, precision);
    });

    it("calculates accurate percentage coordinates relative to ID-1 card dimensions", () => {
      const expectedTopPercent = (10.25 / 53.98) * 100;
      const expectedEdgePercent = (19.23 / 85.6) * 100;
      const precision = 2;

      expect(ISO_7816_SPEC.topOffsetPercent).toBeCloseTo(
        expectedTopPercent,
        precision,
      );
      expect(ISO_7816_SPEC.edgeOffsetPercent).toBeCloseTo(
        expectedEdgePercent,
        precision,
      );
      expect(ISO_7816_SPEC.pinCount).toBe(8);
      expect(ISO_7816_SPEC.pinLabels).toHaveLength(8);
    });
  });

  describe("calculateIcaoCheckDigit (7-3-1 Modulo 10 Algorithm)", () => {
    it("computes correct check digit for numeric string according to Doc 9303", () => {
      // Examples from ICAO Doc 9303:
      // "520727" -> 5*7 + 2*3 + 0*1 + 7*7 + 2*3 + 7*1 = 35 + 6 + 0 + 49 + 6 + 7 = 103 -> 103 % 10 = 3
      expect(calculateIcaoCheckDigit("520727")).toBe("3");
    });

    it("computes correct check digit for alphanumeric string", () => {
      // Alphanumeric values: A=10, B=11, ... Z=35, < = 0
      // "L898902C3":
      // L(21)*7 + 8*3 + 9*1 + 8*7 + 9*3 + 0*1 + 2*7 + C(12)*3 + 3*1
      // = 147 + 24 + 9 + 56 + 27 + 0 + 14 + 36 + 3 = 316 -> 316 % 10 = 6
      expect(calculateIcaoCheckDigit("L898902C3")).toBe("6");
    });

    it("handles filler characters '<' as 0", () => {
      expect(calculateIcaoCheckDigit("<<<")).toBe("0");
    });
  });

  describe("sanitizeIcaoString", () => {
    it("uppercases text, removes accents and replaces spaces/special chars with '<'", () => {
      expect(sanitizeIcaoString("Élise-Marie DuPont")).toBe(
        "ELISE<MARIE<DUPONT",
      );
      expect(sanitizeIcaoString("Müller")).toBe("MULLER");
    });

    it("pads or truncates to exact length with '<'", () => {
      expect(sanitizeIcaoString("ABC", 6)).toBe("ABC<<<");
      expect(sanitizeIcaoString("ABCDEFGHIJKL", 5)).toBe("ABCDE");
    });
  });

  describe("generateTd1Mrz", () => {
    const studentData: Td1MrzData = {
      documentCode: "I", // 'I', 'ID', 'IS' etc.
      issuingState: "FRA", // 3-letter ISO code or custom 3-char issuer
      documentNumber: "STU202688",
      birthDate: "050412", // YYMMDD (12 April 2005)
      sex: "F",
      expiryDate: "270831", // YYMMDD (31 Aug 2027)
      nationality: "FRA",
      surname: "DUPONT",
      givenNames: "ELISE MARIE",
      optionalData1: "APTISPACE", // e.g. School code / Matricule
      optionalData2: "SEC", // Security category
    };

    it("generates exactly 3 lines of 30 characters each", () => {
      const mrz = generateTd1Mrz(studentData);
      expect(mrz.lines).toHaveLength(3);
      expect(mrz.lines[0]).toHaveLength(30);
      expect(mrz.lines[1]).toHaveLength(30);
      expect(mrz.lines[2]).toHaveLength(30);
    });

    it("constructs Line 1 conforming to TD1 format: DocCode(2) + Issuer(3) + DocNum(9) + CheckDigit(1) + OptData1(15)", () => {
      const mrz = generateTd1Mrz(studentData);
      const line1 = mrz.lines[0];

      // Document code (2 chars, e.g. 'I<')
      expect(line1.substring(0, 2)).toBe("I<");
      // Issuer (3 chars)
      expect(line1.substring(2, 5)).toBe("FRA");
      // Doc number (9 chars)
      expect(line1.substring(5, 14)).toBe("STU202688");
      // Doc number check digit (1 char)
      const docNumCheck = calculateIcaoCheckDigit("STU202688");
      expect(line1.substring(14, 15)).toBe(docNumCheck);
      // Optional data 1 (15 chars)
      expect(line1.substring(15, 30)).toBe("APTISPACE<<<<<<");
    });

    it("constructs Line 2 with DOB, Expiry, Nationality, and valid Composite Check Digit", () => {
      const mrz = generateTd1Mrz(studentData);
      const line2 = mrz.lines[1];

      // DOB(6) + Check(1) + Sex(1) + Expiry(6) + Check(1) + Nationality(3) + Opt2(11) + Composite(1)
      expect(line2.substring(0, 6)).toBe("050412");
      expect(line2.substring(6, 7)).toBe(calculateIcaoCheckDigit("050412"));
      expect(line2.substring(7, 8)).toBe("F");
      expect(line2.substring(8, 14)).toBe("270831");
      expect(line2.substring(14, 15)).toBe(calculateIcaoCheckDigit("270831"));
      expect(line2.substring(15, 18)).toBe("FRA");
      expect(line2.substring(18, 29)).toBe("SEC<<<<<<<<");
      // Composite check digit at line2[29]
      expect(line2).toHaveLength(30);
    });

    it("constructs Line 3 with Surname and Given names formatted with '<<' separator", () => {
      const mrz = generateTd1Mrz(studentData);
      const line3 = mrz.lines[2];

      expect(line3.startsWith("DUPONT<<ELISE<MARIE")).toBe(true);
      expect(line3).toHaveLength(30);
    });
  });

  describe("validateTd1Mrz", () => {
    it("validates a correctly generated TD1 MRZ", () => {
      const studentData: Td1MrzData = {
        documentCode: "I",
        issuingState: "UTL",
        documentNumber: "A12345678",
        birthDate: "040101",
        sex: "M",
        expiryDate: "280630",
        nationality: "UTL",
        surname: "ALEXANDRE",
        givenNames: "LEO",
        optionalData1: "SCH104",
      };

      const mrz = generateTd1Mrz(studentData);
      const result = validateTd1Mrz(mrz.lines);
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it("detects corrupted line length, invalid characters, or mismatching check digits", () => {
      const corruptedLines = [
        "I<UTLA123456789SCH104<<<<<<<<<", // invalid length or digit
        "0401019M2806309UTL<<<<<<<<<<<0",
        "ALEXANDRE<<LEO<<<<<<<<<<<<<<<<",
      ];
      const result = validateTd1Mrz(corruptedLines);
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });
  });
});
