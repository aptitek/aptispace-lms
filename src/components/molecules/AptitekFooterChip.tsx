import { useTranslation } from "react-i18next";
import { SplitChip, type SplitChipSegment } from "reapti";
import { buildJwstCreditSegments } from "./JwstCreditChip";

export function AptitekFooterChip(props: {
  readonly showJwstCredit?: boolean;
}) {
  const { t, i18n } = useTranslation();

  const segments: readonly SplitChipSegment[] = [
    {
      id: "made-by",
      label: t("landing.made_by"),
      tone: "surface",
    },
    {
      id: "aptitek",
      icon: (
        <img
          src="/aptitek-logo.svg"
          alt={t("landing.aptitek_logo_alt")}
          className="aptitek-chip-logo"
        />
      ),
      tone: "primary",
      href: "https://aptitek.fr",
      target: "_blank",
      ariaLabel: t("landing.aptitek_link_aria"),
    },
    ...(props.showJwstCredit ? buildJwstCreditSegments(t) : []),
  ];

  return (
    <div className="landing-footer-split-chip">
      <SplitChip
        segments={segments}
        shape="pill"
        variant="tonal"
        size="md"
        separator="divider"
        locale={i18n.language}
        ariaLabel={t("landing.footer_chip_aria")}
        testId="aptitek-footer-chip"
      />
    </div>
  );
}
