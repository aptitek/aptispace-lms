import React from "react";
import { useTranslation } from "react-i18next";

export interface FooterProps {
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({ className = "" }) => {
  const { t } = useTranslation(["common"]);

  return (
    <footer className={`auth-page__footer ${className}`.trim()}>
      <a
        href="https://aptitek.io"
        target="_blank"
        rel="noopener noreferrer"
        className="motion-tactile auth-page__footer-badge"
      >
        <span>{t("footer.madeBy", "Crafted by")}</span>
        <img
          src="/aptitek-logo.svg"
          alt="aptitek.io"
          className="auth-page__footer-logo"
        />
      </a>
    </footer>
  );
};
