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
  pink: "auth-ribbon--pink",
  cyan: "auth-ribbon--cyan",
  blue: "auth-ribbon--blue",
  yellow: "auth-ribbon--yellow",
  violet: "auth-ribbon--violet",
};

const wrapperClassMap: Record<string, string> = {
  "top-right-md": "auth-ribbon__wrapper--tr-md",
  "top-left-md": "auth-ribbon__wrapper--tl-md",
  "top-right-sm": "auth-ribbon__wrapper--tr-sm",
  "top-left-sm": "auth-ribbon__wrapper--tl-sm",
};

const bannerClassMap: Record<string, string> = {
  "top-right-md": "auth-ribbon__banner--tr-md",
  "top-left-md": "auth-ribbon__banner--tl-md",
  "top-right-sm": "auth-ribbon__banner--tr-sm",
  "top-left-sm": "auth-ribbon__banner--tl-sm",
};

export const Ribbon: React.FC<RibbonProps> = ({
  children,
  text = "ALPHA",
  position = "top-right",
  variant = "pink",
  size = "md",
}) => {
  const key = `${position}-${size}`;
  const wrapperClass = wrapperClassMap[key] || "auth-ribbon__wrapper--tr-md";
  const bannerClass = bannerClassMap[key] || "auth-ribbon__banner--tr-md";
  const variantClass = variantClassMap[variant] || "auth-ribbon--pink";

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
