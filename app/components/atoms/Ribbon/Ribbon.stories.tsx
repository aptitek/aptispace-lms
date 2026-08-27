import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { ribbon } from "styled-system/recipes";
import { Ribbon, type RibbonProps } from "./Ribbon";

const StyledRibbonContainer = styled("div", {
  base: {
    position: "relative",
    width: "280px",
    height: "180px",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
    borderRadius: "xl",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
});

const StyledCaption = styled("span", {
  base: {
    fontSize: "xs",
    fontFamily: "var(--font-mono)",
    color: "fg.muted",
  },
});

const meta: Meta<typeof Ribbon> = {
  title: "Atoms/Ribbon",
  component: Ribbon,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Ribbon Atom Component**

Corner status ribbon badge used for credential cards, badges, and promotional headers:
- **Materials**: \`solid\`, \`glass\`, \`holo\`, \`paper\`
- **Colors**: \`primary\`, \`secondary\`, \`success\`, \`warning\`, \`error\`, \`info\`, \`debug\`, named spectrum colors
- **Positions**: \`top-right\`, \`top-left\`, \`bottom-right\`, \`bottom-left\`
- **Sizes**: \`sm\`, \`md\`, \`lg\`
- **Accessibility**: ARIA label support for screen-readers
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    material: {
      control: "select",
      options: ribbon.variantMap.material,
    },
    color: {
      control: "select",
      options: ribbon.variantMap.color,
    },
    position: {
      control: "select",
      options: ribbon.variantMap.position,
    },
    size: {
      control: "select",
      options: ribbon.variantMap.size,
    },
    text: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Ribbon>;

export const Default: Story = {
  args: {
    text: "ALPHA",
    color: "pink",
    position: "top-right",
    size: "md",
  },
  render: (args: RibbonProps) => (
    <StyledRibbonContainer>
      <Ribbon {...args} />
      <StyledCaption>Card Container</StyledCaption>
    </StyledRibbonContainer>
  ),
};

export const CyanTopLeft: Story = {
  name: "Cyan Top-Left Position",
  args: {
    text: "BETA",
    color: "cyan",
    position: "top-left",
    size: "sm",
  },
  render: (args: RibbonProps) => (
    <StyledRibbonContainer>
      <Ribbon {...args} />
      <StyledCaption>Card Container</StyledCaption>
    </StyledRibbonContainer>
  ),
};

export const SuccessBottomRight: Story = {
  name: "Success Bottom-Right Position",
  args: {
    text: "STABLE",
    color: "success",
    position: "bottom-right",
    size: "md",
  },
  render: (args: RibbonProps) => (
    <StyledRibbonContainer>
      <Ribbon {...args} />
      <StyledCaption>Card Container</StyledCaption>
    </StyledRibbonContainer>
  ),
};
