import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { SplitChip } from "reapti";
import {
  generateTd1Mrz,
  type Td1MrzData,
  type Td1MrzLines,
  validateTd1Mrz,
} from "../../core/onboarding/icao9303";

const DEFAULT_MRZ_LINES: Td1MrzLines = [
  "I<APT0942<<<<<4<<<<<<<<<<<<<<<",
  "0001010X3008287APT<<<<<<<<<<<6",
  "CADET<<STUDENT<<<<<<<<<<<<<<<<",
];

type MrzZoneProps = {
  readonly cardData?: Td1MrzData;
  readonly lines?: Td1MrzLines;
  readonly showValidation?: boolean;
  readonly dataTestId?: string;
};

function resolveMrzLines(
  customLines?: Td1MrzLines,
  cardData?: Td1MrzData,
): Td1MrzLines {
  if (customLines) return customLines;
  if (cardData) return generateTd1Mrz(cardData).lines;
  return DEFAULT_MRZ_LINES;
}

function MrzValidationPill(props: { readonly isValid: boolean }) {
  const { t, i18n } = useTranslation();
  const tone = props.isValid ? "primary" : "error";
  const testId = props.isValid ? "mrz-valid-pill" : "mrz-invalid-pill";
  const label = props.isValid
    ? t("onboarding.card.mrz_valid")
    : t("onboarding.card.mrz_invalid");

  return (
    <span className="mrz-zone-status" data-testid={testId}>
      <SplitChip
        segments={[{ id: "mrz-status", label, tone }]}
        shape="pill"
        variant="filled"
        size="sm"
        locale={i18n.language}
        testId={`${testId}-chip`}
      />
    </span>
  );
}

export function MrzZone(props: MrzZoneProps) {
  const { t } = useTranslation();
  const computedLines = useMemo<Td1MrzLines>(
    () => resolveMrzLines(props.lines, props.cardData),
    [props.lines, props.cardData],
  );
  const validation = useMemo(
    () => validateTd1Mrz(computedLines),
    [computedLines],
  );
  const testId = props.dataTestId ?? "mrz-zone";

  return (
    <section
      className="mrz-zone"
      aria-label={t("onboarding.card.mrz_zone")}
      data-testid={testId}
    >
      <pre className="mrz-zone-pre">
        <code className="mrz-zone-code" data-testid={`${testId}-code`}>
          {computedLines.join("\n")}
        </code>
      </pre>
      {props.showValidation ? (
        <MrzValidationPill isValid={validation.isValid} />
      ) : null}
    </section>
  );
}
