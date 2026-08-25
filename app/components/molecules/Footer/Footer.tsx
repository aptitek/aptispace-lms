import React from "react";
import { useTranslation } from "react-i18next";

export interface FooterProps {
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({ className = "" }) => {
  const { t } = useTranslation(["common"]);

  return (
    <footer className={`login-footer-container ${className}`.trim()}>
      <a
        href="https://aptitek.io"
        target="_blank"
        rel="noopener noreferrer"
        className="spring-tactile login-footer-badge"
      >
        <span>{t("footer.madeBy", "Crafted by")}</span>
        <img
          src="/aptitek-logo.svg"
          alt="aptitek.io"
          className="h-4 inline-block align-middle"
        />
      </a>
    </footer>
  );
};
