import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import {
  Toggle,
  ZenithThemeToggle,
  LanguageToggle,
  DevThemeToggle,
} from "./Toggle";

const StyledToggleBox = styled("div", {
  base: {
    p: "8",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: "8",
    bg: "bg.surface",
    borderRadius: "2xl",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const StyledToggleItem = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2",
  },
});

const StyledCaption = styled("span", {
  base: {
    fontSize: "3xs",
    fontFamily: "var(--font-mono)",
    color: "fg.muted",
  },
});

const meta: Meta<typeof Toggle> = {
  title: "Atoms/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Toggle Atom Component**

Unified toggle switch supporting multiple themed variations:
- **\`switch\`**: Material 3 standard switch with dynamic check indicator
- **\`zenith\`**: Celestial orbital arc theme toggle (Sun/Moon with stardust trajectory)
- **\`meridian\`**: Geographic language switcher with rotating flag pucks and country silhouettes (FR / EN)
- **\`cyber\`**: Glowing sci-fi microswitch with zap icon
- **\`dev\`**: Visual linter Dev-Theme toggle
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["switch", "zenith", "meridian", "cyber", "dev"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Switch: Story = {
  args: {
    variant: "switch",
    size: "md",
    checked: false,
  },
  render: (args) => <Toggle {...args} />,
};

export const Zenith: Story = {
  name: "Zenith (Theme Toggle)",
  render: () => <ZenithThemeToggle size="md" />,
};

export const ZenithWithLabels: Story = {
  name: "Zenith with Labels",
  render: () => <ZenithThemeToggle size="md" showLabels />,
};

export const Meridian: Story = {
  name: "Meridian (Language Switcher)",
  render: () => <LanguageToggle size="md" />,
};

export const DevToggle: Story = {
  name: "Dev (Visual Linter Switcher)",
  render: () => <DevThemeToggle size="md" isDev={true} />,
};

export const Cyber: Story = {
  name: "Cyber (Sci-Fi)",
  args: {
    variant: "cyber",
    size: "md",
    checked: false,
  },
  render: (args) => <Toggle {...args} />,
};

export const AllSizes: Story = {
  name: "Zenith Sizes",
  render: () => (
    <StyledToggleBox>
      <StyledToggleItem>
        <ZenithThemeToggle size="sm" />
        <StyledCaption>SM</StyledCaption>
      </StyledToggleItem>
      <StyledToggleItem>
        <ZenithThemeToggle size="md" />
        <StyledCaption>MD</StyledCaption>
      </StyledToggleItem>
      <StyledToggleItem>
        <ZenithThemeToggle size="lg" />
        <StyledCaption>LG</StyledCaption>
      </StyledToggleItem>
    </StyledToggleBox>
  ),
};

export const AllVariants: Story = {
  name: "All Toggle Variants",
  render: () => (
    <StyledToggleBox>
      <StyledToggleItem>
        <Toggle variant="switch" size="md" />
        <StyledCaption>Switch</StyledCaption>
      </StyledToggleItem>
      <StyledToggleItem>
        <ZenithThemeToggle size="md" />
        <StyledCaption>Zenith</StyledCaption>
      </StyledToggleItem>
      <StyledToggleItem>
        <LanguageToggle size="md" />
        <StyledCaption>Meridian</StyledCaption>
      </StyledToggleItem>
      <StyledToggleItem>
        <DevThemeToggle size="md" isDev={true} />
        <StyledCaption>Dev Linter</StyledCaption>
      </StyledToggleItem>
      <StyledToggleItem>
        <Toggle variant="cyber" size="md" />
        <StyledCaption>Cyber</StyledCaption>
      </StyledToggleItem>
    </StyledToggleBox>
  ),
};
