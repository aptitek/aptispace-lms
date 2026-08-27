import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { css } from "styled-system/css";
import { ribbon } from "styled-system/recipes";
import { Ribbon } from "./Ribbon";

const containerStyle = css({
  position: "relative",
  width: "300px",
  height: "200px",
  bg: "bg.surface",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "border.default",
  borderRadius: "xl",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
});

const labelStyle = css({
  fontSize: "sm",
  color: "fg.muted",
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

Corner status ribbon badge used for cards, badges, and promotional headers:
- **Materials**: \`solid\`, \`glass\`, \`holo\`, \`paper\`
- **Colors**: \`primary\`, \`secondary\`, \`success\`, \`warning\`, \`error\`, \`info\`, \`debug\`, named spectrum colors
- **Positions**: \`top-right\`, \`top-left\`, \`bottom-right\`, \`bottom-left\`
- **Sizes**: \`sm\`, \`md\`, \`lg\`
- **Accessibility**: Built-in ARIA label for screen-readers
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
  render: (args) => (
    <div className={containerStyle}>
      <Ribbon {...args} />
      <span className={labelStyle}>Card Container</span>
    </div>
  ),
};

export const CyanTopLeft: Story = {
  args: {
    text: "BETA",
    color: "cyan",
    position: "top-left",
    size: "sm",
  },
  render: (args) => (
    <div className={containerStyle}>
      <Ribbon {...args} />
      <span className={labelStyle}>Card Container</span>
    </div>
  ),
};

export const SuccessBottomRight: Story = {
  args: {
    text: "STABLE",
    color: "success",
    position: "bottom-right",
    size: "md",
  },
  render: (args) => (
    <div className={containerStyle}>
      <Ribbon {...args} />
      <span className={labelStyle}>Card Container</span>
    </div>
  ),
};
