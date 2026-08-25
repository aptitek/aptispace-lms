import React from "react";

export type RibbonPosition = "top-right" | "top-left";
export type RibbonVariant = "pink" | "cyan" | "blue" | "yellow" | "violet";
export type RibbonSize = "sm" | "md";

export interface RibbonProps {
  children?: React.ReactNode;
  text?: string;
  position?: RibbonPosition;
  variant?: RibbonVariant;
  size?: RibbonSize;
}

const variantClassMap: Record<RibbonVariant, string> = {
  pink: "login-ribbon--pink",
  cyan: "login-ribbon--cyan",
  blue: "login-ribbon--blue",
  yellow: "login-ribbon--yellow",
  violet: "login-ribbon--violet",
};

const wrapperClassMap: Record<string, string> = {
  "top-right-md": "login-ribbon-wrapper-tr-md",
  "top-left-md": "login-ribbon-wrapper-tl-md",
  "top-right-sm": "login-ribbon-wrapper-tr-sm",
  "top-left-sm": "login-ribbon-wrapper-tl-sm",
};

const bannerClassMap: Record<string, string> = {
  "top-right-md": "login-ribbon-banner-tr-md",
  "top-left-md": "login-ribbon-banner-tl-md",
  "top-right-sm": "login-ribbon-banner-tr-sm",
  "top-left-sm": "login-ribbon-banner-tl-sm",
};

export const Ribbon: React.FC<RibbonProps> = ({
  children,
  text = "ALPHA",
  position = "top-right",
  variant = "pink",
  size = "md",
}) => {
  const key = `${position}-${size}`;
  const wrapperClass = wrapperClassMap[key] || "login-ribbon-wrapper-tr-md";
  const bannerClass = bannerClassMap[key] || "login-ribbon-banner-tr-md";
  const variantClass = variantClassMap[variant] || "login-ribbon--pink";

  return (
    <div
      aria-label={`Status: ${text}`}
      className={wrapperClass}
    >
      <div
        className={`${bannerClass} ${variantClass}`.trim()}
      >
        {children || text}
      </div>
    </div>
  );
};
