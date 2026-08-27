import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { Icon, type IconProps } from "./Icon";
import { ALL_COMPONENT_SIZES } from "~/types/sizes";

const StyledIconRow = styled("div", {
  base: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "6",
    p: "6",
    borderRadius: "2xl",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const StyledIconItem = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2",
    p: "3",
    borderRadius: "lg",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
    minWidth: "70px",
  },
});

const StyledCaption = styled("span", {
  base: {
    fontSize: "3xs",
    fontFamily: "var(--font-mono)",
    color: "fg.muted",
  },
});

const meta: Meta<typeof Icon> = {
  title: "Atoms/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Icon Atom Component**

Standardized Lucide icon atom integrated into the Panda CSS recipe architecture:
- **Identifier**: Fully typed \`IconName\` prop corresponding to Lucide React glyphs
- **Sizes**: Standard design system sizing tiers (\`xs\`, \`sm\`, \`md\`, \`lg\`, \`xl\`, \`2xl\`)
- **Stroke**: Customizable stroke width and responsive color inheritance (\`currentColor\`)
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    name: {
      control: "text",
      description: "Lucide icon identifier name",
    },
    size: {
      control: "select",
      options: ALL_COMPONENT_SIZES,
      description: "Standard design system sizing tier",
    },
    strokeWidth: {
      control: { type: "range", min: 1, max: 3, step: 0.5 },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const Default: Story = {
  args: {
    name: "Sparkles",
    size: "md",
  },
  render: (args: IconProps) => <Icon {...args} />,
};

export const AllSizes: Story = {
  name: "All Design System Sizes",
  render: () => (
    <StyledIconRow>
      {ALL_COMPONENT_SIZES.map((size) => (
        <StyledIconItem key={size}>
          <Icon name="Shield" size={size} />
          <StyledCaption>{size}</StyledCaption>
        </StyledIconItem>
      ))}
    </StyledIconRow>
  ),
};

export const PopularIcons: Story = {
  name: "Popular Icon Catalog",
  render: () => {
    const popular = [
      "Sparkles",
      "Shield",
      "GraduationCap",
      "LogOut",
      "UserCheck",
      "CreditCard",
      "Palette",
      "Terminal",
      "Check",
      "X",
      "Activity",
      "Sun",
      "Moon",
      "Globe",
      "Cpu",
      "Zap",
    ];

    return (
      <StyledIconRow>
        {popular.map((name) => (
          <StyledIconItem key={name}>
            <Icon name={name} size="lg" />
            <StyledCaption>{name}</StyledCaption>
          </StyledIconItem>
        ))}
      </StyledIconRow>
    );
  },
};
