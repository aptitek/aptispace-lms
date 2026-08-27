import React from "react";
import { useTranslation } from "react-i18next";
import { styled } from "styled-system/jsx";
import { Badge } from "~/components/atoms/Badge/Badge";

export interface FooterProps {
  className?: string;
  "data-testid"?: string;
}

const StyledFooter = styled("footer", {
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "2",
    flexWrap: "wrap",
    position: "relative",
    zIndex: 10,
    marginTop: "10",
  },
});

export const Footer: React.FC<FooterProps> = ({
  className,
  "data-testid": dataTestId = "app-footer",
}) => {
  const { t } = useTranslation(["common"]);

  return (
    <StyledFooter data-testid={dataTestId} className={className}>
      <Badge
        href="https://aptitek.io"
        target="_blank"
        rel="noopener noreferrer"
        material="glass"
        color="primary"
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
    </StyledFooter>
  );
};
