import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { Divider, type DividerProps } from "./Divider";
import { Badge } from "~/components/atoms/Badge";

const StyledDividerContainer = styled("div", {
  base: {
    width: "full",
    maxWidth: "500px",
    display: "flex",
    flexDirection: "column",
    gap: "6",
    p: "6",
    borderRadius: "xl",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const StyledVerticalContainer = styled("div", {
  base: {
    height: "120px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "4",
    p: "4",
    borderRadius: "xl",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const StyledLabel = styled("span", {
  base: {
    fontSize: "xs",
    fontFamily: "var(--font-mono)",
    color: "fg.muted",
  },
});

const meta: Meta<typeof Divider> = {
  title: "Atoms/Divider",
  component: Divider,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Divider Atom Component**

Semantic layout divider slot recipe supporting multiple stroke styles and text labels:
- **Orientations**: \`horizontal\`, \`vertical\`
- **Variants**: \`solid\`, \`dashed\`, \`subtle\`
- **Label Slot**: Centered content with symmetric flanking lines
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
    },
    variant: {
      control: "select",
      options: ["solid", "dashed", "subtle"],
    },
    children: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Default: Story = {
  args: {
    orientation: "horizontal",
    variant: "solid",
  },
  render: (args: DividerProps) => (
    <StyledDividerContainer>
      <StyledLabel>Section Alpha</StyledLabel>
      <Divider {...args} />
      <StyledLabel>Section Beta</StyledLabel>
    </StyledDividerContainer>
  ),
};

export const WithTextLabel: Story = {
  args: {
    orientation: "horizontal",
    variant: "solid",
    children: "OR CONTINUE WITH",
  },
  render: (args: DividerProps) => (
    <StyledDividerContainer>
      <Divider {...args} />
    </StyledDividerContainer>
  ),
};

export const WithBadgeLabel: Story = {
  render: () => (
    <StyledDividerContainer>
      <Divider variant="solid">
        <Badge
          material="glass"
          color="secondary"
          size="xs"
          shape="pill"
          showDot
          pulseDot
        >
          LIVE TELEMETRY
        </Badge>
      </Divider>
    </StyledDividerContainer>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <StyledDividerContainer>
      <Divider variant="solid">SOLID</Divider>
      <Divider variant="dashed">DASHED</Divider>
      <Divider variant="subtle">SUBTLE</Divider>
    </StyledDividerContainer>
  ),
};

export const VerticalOrientation: Story = {
  render: () => (
    <StyledVerticalContainer>
      <StyledLabel>LEFT</StyledLabel>
      <Divider orientation="vertical" variant="solid" />
      <StyledLabel>CENTER</StyledLabel>
      <Divider orientation="vertical" variant="dashed" />
      <StyledLabel>RIGHT</StyledLabel>
    </StyledVerticalContainer>
  ),
};
