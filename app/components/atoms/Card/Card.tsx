import React from "react";

export type CardVariant = "elevated" | "filled" | "outlined" | "acrylic";

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  variant?: CardVariant;
  interactive?: boolean;
  children: React.ReactNode;
}

const variantClassMap: Record<CardVariant, string> = {
  acrylic: "login-card-acrylic",
  filled: "login-card-filled",
  outlined: "login-card-outlined",
  elevated: "login-card-elevated",
};

export const Card: React.FC<CardProps> = ({
  variant = "acrylic",
  interactive = false,
  children,
  className = "",
  ...props
}) => {
  const variantClass = variantClassMap[variant];
  const interactiveClass = interactive ? "spring-tactile cursor-pointer" : "cursor-default";

  return (
    <div
      {...props}
      className={`m3-container-transform rounded-[var(--md-shape-xl)] p-6 relative transition-all duration-[var(--md-duration-short)] ${variantClass} ${interactiveClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
};
