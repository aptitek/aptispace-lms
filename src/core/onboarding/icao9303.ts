export interface Td1MrzData {
  readonly documentCode?: string;
  readonly issuingState?: string;
  readonly documentNumber: string;
  readonly birthDate?: string;
  readonly sex?: "M" | "F" | "X" | "<";
  readonly expiryDate?: string;
  readonly nationality?: string;
  readonly surname: string;
  readonly givenNames?: string;
  readonly optional1?: string;
  readonly optional2?: string;
}

interface MrzValidationResult {
  readonly isValid: boolean;
  readonly errors: readonly string[];
}

export type Td1MrzLines = readonly string[];

const ICAO_WEIGHTS = [7, 3, 1] as const;
const TD1_LINE_LENGTH = 30;

function resolveIcaoCharValue(char: string): number {
  const code = char.charCodeAt(0);
  if (code >= 48 && code <= 57) return code - 48;
  if (code >= 65 && code <= 90) return code - 55;
  return 0;
}

export function calculateIcaoCheckDigit(input: string): string {
  const upper = input.toUpperCase();
  let sum = 0;

  for (let i = 0; i < upper.length; i += 1) {
    const char = upper[i] ?? "<";
    const weight = ICAO_WEIGHTS[i % ICAO_WEIGHTS.length] ?? 1;
    sum += resolveIcaoCharValue(char) * weight;
  }

  return String(sum % 10);
}

function sanitizeField(input: string | undefined, length: number): string {
  if (!input) return "<".repeat(length);
  const clean = input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "<");
  return clean.padEnd(length, "<").slice(0, length);
}

function buildLine1(card: Td1MrzData): {
  readonly line1: string;
  readonly docNum: string;
  readonly docCheck: string;
  readonly opt1: string;
} {
  const docCode = sanitizeField(card.documentCode ?? "ID", 2);
  const state = sanitizeField(card.issuingState ?? "APT", 3);
  const docNum = sanitizeField(card.documentNumber, 9);
  const docCheck = calculateIcaoCheckDigit(docNum);
  const opt1 = sanitizeField(card.optional1, 15);
  const line1 = `${docCode}${state}${docNum}${docCheck}${opt1}`.slice(
    0,
    TD1_LINE_LENGTH,
  );
  return { line1, docNum, docCheck, opt1 };
}

function buildLine2(
  card: Td1MrzData,
  line1Parts: {
    readonly docNum: string;
    readonly docCheck: string;
    readonly opt1: string;
  },
): string {
  const birthDate = sanitizeField(card.birthDate ?? "900101", 6);
  const birthCheck = calculateIcaoCheckDigit(birthDate);
  const sex = sanitizeField(card.sex ?? "X", 1);
  const expiryDate = sanitizeField(card.expiryDate ?? "300101", 6);
  const expiryCheck = calculateIcaoCheckDigit(expiryDate);
  const nationality = sanitizeField(card.nationality ?? "APT", 3);
  const opt2 = sanitizeField(card.optional2, 11);
  const compositeSource =
    `${line1Parts.docNum}${line1Parts.docCheck}${line1Parts.opt1}` +
    `${birthDate}${birthCheck}${expiryDate}${expiryCheck}${opt2}`;
  const compositeCheck = calculateIcaoCheckDigit(compositeSource);

  return `${birthDate}${birthCheck}${sex}${expiryDate}${expiryCheck}${nationality}${opt2}${compositeCheck}`.slice(
    0,
    TD1_LINE_LENGTH,
  );
}

function buildLine3(card: Td1MrzData): string {
  const surname = sanitizeField(card.surname, Math.max(1, card.surname.length));
  const givenNames = sanitizeField(card.givenNames, TD1_LINE_LENGTH);
  return sanitizeField(`${surname}<<${givenNames}`, TD1_LINE_LENGTH);
}

export function generateTd1Mrz(cardInput: Td1MrzData): {
  readonly lines: Td1MrzLines;
} {
  const line1Parts = buildLine1(cardInput);
  const line2 = buildLine2(cardInput, line1Parts);
  const line3 = buildLine3(cardInput);
  return { lines: [line1Parts.line1, line2, line3] };
}

export function validateTd1Mrz(mrzLines: Td1MrzLines): MrzValidationResult {
  const errors: string[] = [];
  const line1 = mrzLines[0];
  const line2 = mrzLines[1];
  const line3 = mrzLines[2];

  if (
    !line1 ||
    !line2 ||
    !line3 ||
    line1.length !== TD1_LINE_LENGTH ||
    line2.length !== TD1_LINE_LENGTH ||
    line3.length !== TD1_LINE_LENGTH
  ) {
    errors.push("Each line in TD-1 MRZ must be exactly 30 characters");
    return { isValid: false, errors };
  }

  const expectedDocCheck = calculateIcaoCheckDigit(line1.slice(5, 14));
  if (line1[14] !== expectedDocCheck) {
    errors.push("Document number check digit mismatch");
  }

  const expectedBirthCheck = calculateIcaoCheckDigit(line2.slice(0, 6));
  if (line2[6] !== expectedBirthCheck) {
    errors.push("Birth date check digit mismatch");
  }

  const expectedExpiryCheck = calculateIcaoCheckDigit(line2.slice(8, 14));
  if (line2[14] !== expectedExpiryCheck) {
    errors.push("Expiry date check digit mismatch");
  }

  return { isValid: errors.length === 0, errors };
}
