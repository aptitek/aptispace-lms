/**
 * ICAO Doc 9303 Part 5: Specifications for TD1 size Machine Readable Official Travel Documents
 * and ISO/IEC 7810 ID-1 standard card specifications.
 * References:
 * - https://en.wikipedia.org/wiki/ISO/IEC_7810
 * - https://en.wikipedia.org/wiki/ISO/IEC_7816
 */

export interface Td1MrzData {
  documentCode?: string; // Default: 'I<'
  issuingState: string; // 3-letter ISO 3166-1 alpha-3 code or custom (e.g. 'FRA', 'XSC')
  documentNumber: string; // Up to 9 alphanumeric chars
  birthDate: string; // YYMMDD
  sex: "M" | "F" | "X" | "<";
  expiryDate: string; // YYMMDD
  nationality: string; // 3-letter code
  surname: string;
  givenNames: string;
  optionalData1?: string; // Up to 15 chars (Line 1)
  optionalData2?: string; // Up to 11 chars (Line 2)
}

export interface MrzValidationResult {
  isValid: boolean;
  errors: string[];
}

// ISO/IEC 7810 ID-1 Standard Dimensions Constants
const ID1_WIDTH_MM = 85.6;
const ID1_HEIGHT_MM = 53.98;
const ID1_THICKNESS_MM = 0.76;
const ID1_CORNER_RADIUS_MM = 3.18;
const ID1_WIDTH_INCHES = 3.37;
const ID1_HEIGHT_INCHES = 2.125;
const ID1_THICKNESS_INCHES = 0.03;
const ID1_CORNER_RADIUS_INCHES = 0.125;
const PERCENT_FACTOR = 100;

// ISO/IEC 7816-2 Contact Dimensions & Coordinate Constants (Table 1 & Figure 1)
const ISO7816_ROW1_TOP_MIN_MM = 10.25;
const ISO7816_ROW1_TOP_MAX_MM = 12.25;
const ISO7816_ROW2_BOTTOM_MIN_MM = 17.87;
const ISO7816_ROW2_BOTTOM_MAX_MM = 19.87;
const ISO7816_COL1_LEFT_MIN_MM = 19.23;
const ISO7816_COL1_LEFT_MAX_MM = 20.93;
const ISO7816_COL4_RIGHT_MIN_MM = 26.85;
const ISO7816_COL4_RIGHT_MAX_MM = 28.55;
const ISO7816_CONTACT_MIN_WIDTH_MM = 2.0;
const ISO7816_CONTACT_MIN_HEIGHT_MM = 1.7;
const ISO7816_ROW_PITCH_MM = 7.62;
const ISO7816_COL_PITCH_MM = 2.54;
const ISO7816_PIN_COUNT = 8;
const ISO7816_MODULE_TYPICAL_WIDTH_MM = 11.8;
const ISO7816_MODULE_TYPICAL_HEIGHT_MM = 9.5;

/**
 * ISO/IEC 7810 ID-1 Standard Physical Dimensions & Nominal Tolerances
 * Width: 85.60 mm (3.370 in)
 * Height: 53.98 mm (2.125 in)
 * Thickness: 0.76 mm (0.030 in)
 * Corner Radius: 3.18 mm (0.125 in)
 * Aspect Ratio: 85.60 / 53.98 ≈ 1.58577
 */
export const ISO_7810_ID1_SPEC = {
  widthMm: ID1_WIDTH_MM,
  heightMm: ID1_HEIGHT_MM,
  thicknessMm: ID1_THICKNESS_MM,
  cornerRadiusMm: ID1_CORNER_RADIUS_MM,
  aspectRatio: ID1_WIDTH_MM / ID1_HEIGHT_MM,
  widthInches: ID1_WIDTH_INCHES,
  heightInches: ID1_HEIGHT_INCHES,
  thicknessInches: ID1_THICKNESS_INCHES,
  cornerRadiusInches: ID1_CORNER_RADIUS_INCHES,
  zones: {
    zone1: "Issuing State or Organization",
    zone2: "Holder Identification (Surname, Given Names)",
    zone3: "Document Properties & Validity",
    zone4: "Cardholder Signature & Verification",
    zone5: "Biometric Portrait Identification",
    zone6: "Smart Card Microchip (ISO 7816)",
    zone7: "Machine Readable Zone (ICAO 9303 TD1 3-line MRZ)",
  },
} as const;

/**
 * ISO/IEC 7816-2 Standard Contact Pad Dimensions & Physical Coordinates
 * Table 1: Location of contacts relative to top and reference edges
 */
export const ISO_7816_SPEC = {
  row1TopMinMm: ISO7816_ROW1_TOP_MIN_MM,
  row1TopMaxMm: ISO7816_ROW1_TOP_MAX_MM,
  row2BottomMinMm: ISO7816_ROW2_BOTTOM_MIN_MM,
  row2BottomMaxMm: ISO7816_ROW2_BOTTOM_MAX_MM,
  col1LeftMinMm: ISO7816_COL1_LEFT_MIN_MM,
  col1LeftMaxMm: ISO7816_COL1_LEFT_MAX_MM,
  col4RightMinMm: ISO7816_COL4_RIGHT_MIN_MM,
  col4RightMaxMm: ISO7816_COL4_RIGHT_MAX_MM,
  contactMinWidthMm: ISO7816_CONTACT_MIN_WIDTH_MM,
  contactMinHeightMm: ISO7816_CONTACT_MIN_HEIGHT_MM,
  rowPitchMm: ISO7816_ROW_PITCH_MM,
  colPitchMm: ISO7816_COL_PITCH_MM,
  typicalModuleWidthMm: ISO7816_MODULE_TYPICAL_WIDTH_MM,
  typicalModuleHeightMm: ISO7816_MODULE_TYPICAL_HEIGHT_MM,
  pinCount: ISO7816_PIN_COUNT,
  // Relative percentages on ID-1 Card
  topOffsetPercent: (ISO7816_ROW1_TOP_MIN_MM / ID1_HEIGHT_MM) * PERCENT_FACTOR, // 18.99%
  edgeOffsetPercent: (ISO7816_COL1_LEFT_MIN_MM / ID1_WIDTH_MM) * PERCENT_FACTOR, // 22.47%
  moduleWidthPercent:
    (ISO7816_MODULE_TYPICAL_WIDTH_MM / ID1_WIDTH_MM) * PERCENT_FACTOR, // 13.78%
  moduleHeightPercent:
    (ISO7816_MODULE_TYPICAL_HEIGHT_MM / ID1_HEIGHT_MM) * PERCENT_FACTOR, // 17.60%
  pinLabels: [
    "C1: VCC (Supply voltage)",
    "C2: RST (Reset signal)",
    "C3: CLK (Clock signal)",
    "C4: AUX1 (Auxiliary / USB D+)",
    "C5: GND (Ground)",
    "C6: VPP (Programming voltage)",
    "C7: I/O (Data input/output)",
    "C8: AUX2 (Auxiliary / USB D-)",
  ] as const,
} as const;

// Named constants to strictly satisfy @typescript-eslint/no-magic-numbers
const ASCII_0 = 48;
const ASCII_9 = 57;
const ASCII_UPPER_A = 65;
const ASCII_UPPER_Z = 90;
const ALPHA_OFFSET = 10;
const MOD_BASE_10 = 10;

const WEIGHT_7 = 7;
const WEIGHT_3 = 3;
const WEIGHT_1 = 1;
const ICAO_WEIGHTS = [WEIGHT_7, WEIGHT_3, WEIGHT_1] as const;

export const TD1_LINE_LENGTH = 30;
export const TD1_LINE_COUNT = 3;
export const DOC_CODE_LENGTH = 2;
export const ISSUER_LENGTH = 3;
export const DOC_NUM_LENGTH = 9;
export const CHECK_DIGIT_LENGTH = 1;
export const OPT_DATA_1_LENGTH = 15;
export const OPT_DATA_2_LENGTH = 11;
export const DATE_FIELD_LENGTH = 6;
export const NATIONALITY_LENGTH = 3;
export const SEX_FIELD_LENGTH = 1;

// Index slices for TD1 Line 1 & Line 2 validation
const L1_DOC_START = 5;
const L1_DOC_END = 14;
const L1_DOC_CHECK = 14;
const L1_DOC_CHECK_END = 15;
const L1_OPT1_START = 15;
const L1_OPT1_END = 30;

const L2_DOB_START = 0;
const L2_DOB_END = 6;
const L2_DOB_CHECK = 6;
const L2_DOB_CHECK_END = 7;

const L2_EXP_START = 8;
const L2_EXP_END = 14;
const L2_EXP_CHECK = 14;
const L2_EXP_CHECK_END = 15;

const L2_OPT2_START = 18;
const L2_OPT2_END = 29;
const L2_COMPOSITE_CHECK = 29;
const L2_COMPOSITE_CHECK_END = 30;

/**
 * Character value table according to ICAO Doc 9303:
 * '0'-'9': 0-9
 * 'A'-'Z': 10-35
 * '<': 0
 */
export function getIcaoCharValue(char: string): number {
  const code = char.toUpperCase().charCodeAt(0);
  if (code >= ASCII_0 && code <= ASCII_9) {
    return code - ASCII_0; // '0'-'9' -> 0-9
  }
  if (code >= ASCII_UPPER_A && code <= ASCII_UPPER_Z) {
    return code - ASCII_UPPER_A + ALPHA_OFFSET; // 'A'-'Z' -> 10-35
  }
  return 0; // '<' or any other non-alphanumeric character is treated as 0
}

/**
 * Calculates ICAO 9303 Check Digit using the 7-3-1 repetitive weighting system modulo 10.
 */
export function calculateIcaoCheckDigit(data: string): string {
  let sum = 0;

  for (let i = 0; i < data.length; i++) {
    const charVal = getIcaoCharValue(data[i] ?? "<");
    const weight = ICAO_WEIGHTS[i % ICAO_WEIGHTS.length] ?? WEIGHT_1;
    sum += charVal * weight;
  }

  return (sum % MOD_BASE_10).toString();
}

/**
 * Sanitizes and transliterates string to ICAO 9303 OCR-B compatible uppercase characters.
 * Replaces spaces, accents, and unsupported characters with `<` or transliterations.
 */
export function sanitizeIcaoString(str: string, targetLength?: number): string {
  if (!str) {
    return targetLength ? "<".repeat(targetLength) : "";
  }

  // Normalize and remove accents/diacritics
  const normalized = str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();

  // Replace any non-alphanumeric character (spaces, hyphens, punctuation) with '<'
  let sanitized = normalized.replace(/[^A-Z0-9]/g, "<");

  // Collapse multiple consecutive '<' in names if needed, but per ICAO, separators should be preserved
  if (targetLength !== undefined) {
    if (sanitized.length < targetLength) {
      sanitized = sanitized.padEnd(targetLength, "<");
    } else {
      sanitized = sanitized.substring(0, targetLength);
    }
  }

  return sanitized;
}

/**
 * Generates an ICAO Doc 9303 compliant TD1 Machine Readable Zone (MRZ).
 * Returns exactly 3 lines of 30 characters each.
 */
export function generateTd1Mrz(data: Td1MrzData): {
  lines: [string, string, string];
  raw: string;
} {
  // Document Code (2 chars)
  const docCodeRaw = data.documentCode?.toUpperCase() || "I";
  const docCode =
    docCodeRaw.length === 1
      ? `${docCodeRaw}<`
      : sanitizeIcaoString(docCodeRaw, DOC_CODE_LENGTH);

  // Issuing State (3 chars)
  const issuingState = sanitizeIcaoString(data.issuingState, ISSUER_LENGTH);

  // Document Number (9 chars) + Check Digit (1 char)
  const docNumClean = sanitizeIcaoString(data.documentNumber, DOC_NUM_LENGTH);
  const docNumCheck = calculateIcaoCheckDigit(docNumClean);

  // Optional Data 1 (15 chars)
  const optData1 = sanitizeIcaoString(
    data.optionalData1 || "",
    OPT_DATA_1_LENGTH,
  );

  // Line 1: [DocCode(2)][Issuer(3)][DocNumber(9)][CheckDigit(1)][OptData1(15)] -> Total 30 chars
  const line1 = `${docCode}${issuingState}${docNumClean}${docNumCheck}${optData1}`;

  // Date of Birth (6 chars: YYMMDD) + Check Digit (1 char)
  const dobClean = sanitizeIcaoString(data.birthDate, DATE_FIELD_LENGTH);
  const dobCheck = calculateIcaoCheckDigit(dobClean);

  // Sex (1 char: M, F, X, or <)
  const sexChar = data.sex
    ? sanitizeIcaoString(data.sex, SEX_FIELD_LENGTH)
    : "<";

  // Expiration Date (6 chars: YYMMDD) + Check Digit (1 char)
  const expClean = sanitizeIcaoString(data.expiryDate, DATE_FIELD_LENGTH);
  const expCheck = calculateIcaoCheckDigit(expClean);

  // Nationality (3 chars)
  const nationality = sanitizeIcaoString(data.nationality, NATIONALITY_LENGTH);

  // Optional Data 2 (11 chars)
  const optData2 = sanitizeIcaoString(
    data.optionalData2 || "",
    OPT_DATA_2_LENGTH,
  );

  // Composite Check Digit Calculation for TD1 Line 2:
  const compositeInput = `${docNumClean}${docNumCheck}${optData1}${dobClean}${dobCheck}${expClean}${expCheck}${optData2}`;
  const compositeCheck = calculateIcaoCheckDigit(compositeInput);

  // Line 2: [DOB(6)][DOBCheck(1)][Sex(1)][Exp(6)][ExpCheck(1)][Nat(3)][OptData2(11)][CompositeCheck(1)] -> Total 30 chars
  const line2 = `${dobClean}${dobCheck}${sexChar}${expClean}${expCheck}${nationality}${optData2}${compositeCheck}`;

  // Line 3: Name: [Surname]<<[GivenNames] padded with '<' to 30 chars
  const cleanSurname = sanitizeIcaoString(data.surname)
    .replace(/<+/g, "<")
    .replace(/^<|>$/g, "");
  const cleanGiven = sanitizeIcaoString(data.givenNames)
    .replace(/<+/g, "<")
    .replace(/^<|>$/g, "");
  const fullNameStr = `${cleanSurname}<<${cleanGiven}`;
  const line3 = sanitizeIcaoString(fullNameStr, TD1_LINE_LENGTH);

  return {
    lines: [line1, line2, line3],
    raw: `${line1}\n${line2}\n${line3}`,
  };
}

/**
 * Validates a 3-line TD1 MRZ against ICAO 9303 rules.
 */
export function validateTd1Mrz(lines: string[]): MrzValidationResult {
  const errors: string[] = [];

  if (!lines || lines.length !== TD1_LINE_COUNT) {
    return {
      isValid: false,
      errors: ["MRZ must consist of exactly 3 lines."],
    };
  }

  const [line1, line2, line3] = lines;

  if (line1?.length !== TD1_LINE_LENGTH) {
    errors.push(
      `Line 1 length is ${line1?.length || 0}, expected ${TD1_LINE_LENGTH}.`,
    );
  }
  if (line2?.length !== TD1_LINE_LENGTH) {
    errors.push(
      `Line 2 length is ${line2?.length || 0}, expected ${TD1_LINE_LENGTH}.`,
    );
  }
  if (line3?.length !== TD1_LINE_LENGTH) {
    errors.push(
      `Line 3 length is ${line3?.length || 0}, expected ${TD1_LINE_LENGTH}.`,
    );
  }

  if (errors.length > 0) {
    return { isValid: false, errors };
  }

  const l1 = line1!;
  const l2 = line2!;

  // Verify Line 1 check digit (doc number)
  const docNum = l1.substring(L1_DOC_START, L1_DOC_END);
  const docNumCheck = l1.substring(L1_DOC_CHECK, L1_DOC_CHECK_END);
  const expectedDocNumCheck = calculateIcaoCheckDigit(docNum);
  if (docNumCheck !== expectedDocNumCheck) {
    errors.push(
      `Document number check digit mismatch: got ${docNumCheck}, expected ${expectedDocNumCheck}`,
    );
  }

  // Verify Line 2 check digits (DOB & Expiry)
  const dob = l2.substring(L2_DOB_START, L2_DOB_END);
  const dobCheck = l2.substring(L2_DOB_CHECK, L2_DOB_CHECK_END);
  const expectedDobCheck = calculateIcaoCheckDigit(dob);
  if (dobCheck !== expectedDobCheck) {
    errors.push(
      `Date of birth check digit mismatch: got ${dobCheck}, expected ${expectedDobCheck}`,
    );
  }

  const exp = l2.substring(L2_EXP_START, L2_EXP_END);
  const expCheck = l2.substring(L2_EXP_CHECK, L2_EXP_CHECK_END);
  const expectedExpCheck = calculateIcaoCheckDigit(exp);
  if (expCheck !== expectedExpCheck) {
    errors.push(
      `Expiration date check digit mismatch: got ${expCheck}, expected ${expectedExpCheck}`,
    );
  }

  // Verify composite check digit (Line 2 char 29)
  const optData1 = l1.substring(L1_OPT1_START, L1_OPT1_END);
  const optData2 = l2.substring(L2_OPT2_START, L2_OPT2_END);
  const compositeInput = `${docNum}${docNumCheck}${optData1}${dob}${dobCheck}${exp}${expCheck}${optData2}`;
  const compositeCheck = l2.substring(
    L2_COMPOSITE_CHECK,
    L2_COMPOSITE_CHECK_END,
  );
  const expectedCompositeCheck = calculateIcaoCheckDigit(compositeInput);
  if (compositeCheck !== expectedCompositeCheck) {
    errors.push(
      `Composite check digit mismatch: got ${compositeCheck}, expected ${expectedCompositeCheck}`,
    );
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}
