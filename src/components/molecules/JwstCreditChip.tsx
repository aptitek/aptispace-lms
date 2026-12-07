import type { TFunction } from "i18next";
import { useTranslation } from "react-i18next";
import { SplitChip, type SplitChipSegment } from "reapti";

export const JWST_DEEP_FIELD_CREDIT_URL =
  "https://webbtelescope.org/contents/media/images/2022/038/01G7JGTH21B5GN9VCYAHBXKSD1";

export function buildJwstCreditSegments(
  t: TFunction,
): readonly SplitChipSegment[] {
  return [
    {
      id: "nasa-logo",
      icon: (
        <img
          src="/nasa-logo.svg"
          alt={t("landing.nasa_logo_alt")}
          className="jwst-credit-logo"
        />
      ),
      tone: "surface",
      href: JWST_DEEP_FIELD_CREDIT_URL,
      target: "_blank",
      ariaLabel: t("landing.jwst_credit_link_aria"),
    },
    {
      id: "jwst-credit",
      label: t("landing.jwst_credit_label"),
      tone: "surface",
    },
  ];
}

export function JwstCreditChip() {
  const { t, i18n } = useTranslation();

  return (
    <div className="jwst-credit-anchor" data-testid="jwst-credit-anchor">
      <SplitChip
        segments={buildJwstCreditSegments(t)}
        shape="pill"
        variant="tonal"
        size="sm"
        separator="divider"
        locale={i18n.language}
        ariaLabel={t("landing.jwst_credit_chip_aria")}
        testId="jwst-credit-chip"
      />
    </div>
  );
}
