import { defineRecipe } from "@pandacss/dev";

export const ribbonRecipe = defineRecipe({
  className: "ribbon",
  description:
    "Corner status ribbon recipe with glassmorphic gradients and angled orientation",
  base: {
    position: "absolute",
    textAlign: "center",
    fontWeight: "800",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
    borderTopWidth: "1px",
    borderTopStyle: "solid",
    borderTopColor: "rgba(253, 246, 227, 0.35)",
    borderBottomWidth: "1px",
    borderBottomStyle: "solid",
    borderBottomColor: "rgba(0, 20, 26, 0.25)",
    userSelect: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  variants: {
    position: {
      "top-right": {},
      "top-left": {},
      "bottom-right": {},
      "bottom-left": {},
    },
    size: {
      sm: {
        fontSize: "0.65rem",
        paddingTop: "0.2rem",
        paddingBottom: "0.2rem",
      },
      md: {
        fontSize: "0.72rem",
        paddingTop: "0.3rem",
        paddingBottom: "0.3rem",
      },
      lg: {
        fontSize: "0.8rem",
        paddingTop: "0.35rem",
        paddingBottom: "0.35rem",
      },
    },
    variant: {
      pink: {
        background:
          "linear-gradient(135deg, rgba(225, 48, 133, 0.92), rgba(211, 54, 130, 0.95))",
        color: "solarized.base3",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 16px rgba(211, 54, 130, 0.6)",
      },
      cyan: {
        background:
          "linear-gradient(135deg, rgba(42, 161, 152, 0.95), rgba(38, 139, 210, 0.95))",
        color: "solarized.base03",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(42, 161, 152, 0.5)",
      },
      blue: {
        background:
          "linear-gradient(135deg, rgba(38, 139, 210, 0.95), rgba(108, 113, 196, 0.95))",
        color: "solarized.base3",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(38, 139, 210, 0.5)",
      },
      yellow: {
        background:
          "linear-gradient(135deg, rgba(181, 137, 0, 0.95), rgba(203, 75, 22, 0.95))",
        color: "solarized.base03",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(181, 137, 0, 0.5)",
      },
      violet: {
        background:
          "linear-gradient(135deg, rgba(108, 113, 196, 0.95), rgba(211, 54, 130, 0.95))",
        color: "solarized.base3",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(108, 113, 196, 0.5)",
      },
      primary: {
        background:
          "linear-gradient(135deg, rgba(42, 161, 152, 0.95), rgba(38, 139, 210, 0.95))",
        color: "solarized.base03",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(42, 161, 152, 0.5)",
      },
      secondary: {
        background:
          "linear-gradient(135deg, rgba(225, 48, 133, 0.92), rgba(211, 54, 130, 0.95))",
        color: "solarized.base3",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 16px rgba(211, 54, 130, 0.6)",
      },
      success: {
        background:
          "linear-gradient(135deg, rgba(133, 153, 0, 0.95), rgba(42, 161, 152, 0.95))",
        color: "solarized.base3",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(133, 153, 0, 0.5)",
      },
      warning: {
        background:
          "linear-gradient(135deg, rgba(181, 137, 0, 0.95), rgba(203, 75, 22, 0.95))",
        color: "solarized.base03",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(181, 137, 0, 0.5)",
      },
      error: {
        background:
          "linear-gradient(135deg, rgba(220, 50, 47, 0.95), rgba(211, 54, 130, 0.95))",
        color: "solarized.base3",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(220, 50, 47, 0.5)",
      },
    },
    tone: {
      pink: {
        background:
          "linear-gradient(135deg, rgba(225, 48, 133, 0.92), rgba(211, 54, 130, 0.95))",
        color: "solarized.base3",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 16px rgba(211, 54, 130, 0.6)",
      },
      cyan: {
        background:
          "linear-gradient(135deg, rgba(42, 161, 152, 0.95), rgba(38, 139, 210, 0.95))",
        color: "solarized.base03",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(42, 161, 152, 0.5)",
      },
      blue: {
        background:
          "linear-gradient(135deg, rgba(38, 139, 210, 0.95), rgba(108, 113, 196, 0.95))",
        color: "solarized.base3",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(38, 139, 210, 0.5)",
      },
      yellow: {
        background:
          "linear-gradient(135deg, rgba(181, 137, 0, 0.95), rgba(203, 75, 22, 0.95))",
        color: "solarized.base03",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(181, 137, 0, 0.5)",
      },
      violet: {
        background:
          "linear-gradient(135deg, rgba(108, 113, 196, 0.95), rgba(211, 54, 130, 0.95))",
        color: "solarized.base3",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(108, 113, 196, 0.5)",
      },
      primary: {
        background:
          "linear-gradient(135deg, rgba(42, 161, 152, 0.95), rgba(38, 139, 210, 0.95))",
        color: "solarized.base03",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(42, 161, 152, 0.5)",
      },
      secondary: {
        background:
          "linear-gradient(135deg, rgba(225, 48, 133, 0.92), rgba(211, 54, 130, 0.95))",
        color: "solarized.base3",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 16px rgba(211, 54, 130, 0.6)",
      },
      success: {
        background:
          "linear-gradient(135deg, rgba(133, 153, 0, 0.95), rgba(42, 161, 152, 0.95))",
        color: "solarized.base3",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(133, 153, 0, 0.5)",
      },
      warning: {
        background:
          "linear-gradient(135deg, rgba(181, 137, 0, 0.95), rgba(203, 75, 22, 0.95))",
        color: "solarized.base03",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(181, 137, 0, 0.5)",
      },
      error: {
        background:
          "linear-gradient(135deg, rgba(220, 50, 47, 0.95), rgba(211, 54, 130, 0.95))",
        color: "solarized.base3",
        boxShadow:
          "0 3px 10px rgba(0, 20, 26, 0.35), 0 0 14px rgba(220, 50, 47, 0.5)",
      },
    },
  },
  compoundVariants: [
    // Top-Right Positions
    {
      position: "top-right",
      size: "sm",
      css: {
        top: "14px",
        right: "-30px",
        width: "110px",
        transform: "rotate(45deg)",
      },
    },
    {
      position: "top-right",
      size: "md",
      css: {
        top: "18px",
        right: "-32px",
        width: "130px",
        transform: "rotate(45deg)",
      },
    },
    {
      position: "top-right",
      size: "lg",
      css: {
        top: "22px",
        right: "-36px",
        width: "150px",
        transform: "rotate(45deg)",
      },
    },
    // Top-Left Positions
    {
      position: "top-left",
      size: "sm",
      css: {
        top: "14px",
        left: "-30px",
        width: "110px",
        transform: "rotate(-45deg)",
      },
    },
    {
      position: "top-left",
      size: "md",
      css: {
        top: "18px",
        left: "-32px",
        width: "130px",
        transform: "rotate(-45deg)",
      },
    },
    {
      position: "top-left",
      size: "lg",
      css: {
        top: "22px",
        left: "-36px",
        width: "150px",
        transform: "rotate(-45deg)",
      },
    },
    // Bottom-Right Positions
    {
      position: "bottom-right",
      size: "sm",
      css: {
        bottom: "14px",
        right: "-30px",
        width: "110px",
        transform: "rotate(-45deg)",
      },
    },
    {
      position: "bottom-right",
      size: "md",
      css: {
        bottom: "18px",
        right: "-32px",
        width: "130px",
        transform: "rotate(-45deg)",
      },
    },
    {
      position: "bottom-right",
      size: "lg",
      css: {
        bottom: "22px",
        right: "-36px",
        width: "150px",
        transform: "rotate(-45deg)",
      },
    },
    // Bottom-Left Positions
    {
      position: "bottom-left",
      size: "sm",
      css: {
        bottom: "14px",
        left: "-30px",
        width: "110px",
        transform: "rotate(45deg)",
      },
    },
    {
      position: "bottom-left",
      size: "md",
      css: {
        bottom: "18px",
        left: "-32px",
        width: "130px",
        transform: "rotate(45deg)",
      },
    },
    {
      position: "bottom-left",
      size: "lg",
      css: {
        bottom: "22px",
        left: "-36px",
        width: "150px",
        transform: "rotate(45deg)",
      },
    },
  ],
  defaultVariants: {
    position: "top-right",
    size: "md",
    variant: "pink",
  },
});
