import React from "react";
import { useTranslation } from "react-i18next";
import { Badge } from "~/components/atoms/Badge/Badge";

export interface FooterProps {
  className?: string;
  "data-testid"?: string;
}

export const Footer: React.FC<FooterProps> = ({
  className = "",
  "data-testid": dataTestId = "app-footer",
}) => {
  const { t } = useTranslation(["common"]);

  return (
    <footer
      data-testid={dataTestId}
      className={`auth-page__footer ${className}`.trim()}
    >
      <Badge
        href="https://aptitek.io"
        target="_blank"
        rel="noopener noreferrer"
        variant="subtle"
        tone="primary"
        shape="pill"
        size="sm"
        imageSrc="/aptitek-logo.svg"
        imageAlt="aptitek.io"
        imagePosition="right"
        className="auth-page__footer-badge"
        data-testid="footer-badge"
      >
        {t("footer.madeBy", "Crafted by")}
      </Badge>
    </footer>
  );
};
