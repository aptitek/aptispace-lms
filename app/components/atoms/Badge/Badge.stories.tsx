import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { badge } from "styled-system/recipes";
import { Badge, type BadgeProps } from "./Badge";

const StyledBadgeGallery = styled("div", {
  base: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "3",
    p: "6",
    borderRadius: "2xl",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const meta: Meta<typeof Badge> = {
  title: "Atoms/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Badge Atom Component**

Unified semantic badge for states, categories, role tags, linked actions, and image branding:
- **Materials**: \`solid\`, \`glass\`, \`holo\`, \`paper\`
- **Colors**: \`primary\`, \`secondary\`, \`success\`, \`info\`, \`warning\`, \`error\`, \`debug\`, \`gray\`, and spectrum colors
- **Shapes**: \`rounded\`, \`pill\`, \`square\`, \`squircle\`
- **Link**: Supply \`href\` to render as an accessible \`<a>\` tag with tactile hover
- **Image**: Supply \`imageSrc\` with \`imagePosition="left"|"right"\` for inline brand logos
- **Animation**: Micro-tactile hover feedback and pulsing status dots
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    material: {
      control: "select",
      options: badge.variantMap.material,
    },
    color: {
      control: "select",
      options: badge.variantMap.color,
    },
    size: {
      control: "select",
      options: badge.variantMap.size,
    },
    shape: {
      control: "select",
      options: badge.variantMap.shape,
    },
    showDot: { control: "boolean" },
    pulseDot: { control: "boolean" },
    interactive: { control: "boolean" },
    href: { control: "text" },
    target: { control: "text" },
    imageSrc: { control: "text" },
    imageAlt: { control: "text" },
    imagePosition: {
      control: "select",
      options: ["left", "right"],
    },
    children: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    children: "Badge",
    material: "solid",
    color: "primary",
    size: "sm",
    shape: "rounded",
  },
  render: (args: BadgeProps) => <Badge {...args} />,
};

export const WarningAdmin: Story = {
  args: {
    children: "Administrator",
    material: "solid",
    color: "warning",
    icon: "Shield",
    shape: "pill",
  },
  render: (args: BadgeProps) => <Badge {...args} />,
};

export const LiquidGlass: Story = {
  args: {
    children: "Verified ID",
    material: "glass",
    color: "secondary",
    icon: "Cpu",
    shape: "pill",
  },
  render: (args: BadgeProps) => <Badge {...args} />,
};

export const HoloBadge: Story = {
  args: {
    children: "Holographic",
    material: "holo",
    color: "debug",
    icon: "Sparkles",
    shape: "pill",
  },
  render: (args: BadgeProps) => <Badge {...args} />,
};

export const SquircleBadge: Story = {
  args: {
    children: "Squircle Badge",
    material: "paper",
    color: "debug",
    shape: "squircle",
  },
  render: (args: BadgeProps) => <Badge {...args} />,
};

export const SecondaryStudent: Story = {
  args: {
    children: "Student Cadet",
    material: "glass",
    color: "secondary",
    icon: "Sparkles",
    showDot: true,
    pulseDot: true,
  },
  render: (args: BadgeProps) => <Badge {...args} />,
};

export const LinkedBadge: Story = {
  name: "Linked Badge (href)",
  args: {
    children: "Crafted by",
    href: "https://aptitek.io",
    target: "_blank",
    imageSrc: "/aptitek-logo.svg",
    imageAlt: "aptitek.io",
    imagePosition: "right",
    shape: "pill",
    size: "sm",
  },
  render: (args: BadgeProps) => <Badge {...args} />,
};

export const ImageLeft: Story = {
  name: "Image Left Position",
  args: {
    children: "AptiSpace",
    imageSrc: "/aptitek-logo.svg",
    imageAlt: "Logo",
    imagePosition: "left",
    material: "paper",
    color: "secondary",
    shape: "pill",
    size: "md",
  },
  render: (args: BadgeProps) => <Badge {...args} />,
};

export const ToneCollection: Story = {
  name: "All Colors & Materials",
  render: () => (
    <StyledBadgeGallery>
      <Badge shape="pill" color="secondary" size="sm" showDot pulseDot>
        SECONDARY
      </Badge>
      <Badge shape="pill" color="warning" size="sm" icon="Shield">
        WARNING
      </Badge>
      <Badge shape="pill" color="success" size="sm" icon="Star">
        SUCCESS
      </Badge>
      <Badge shape="pill" color="info" size="sm" icon="Sparkles">
        INFO
      </Badge>
      <Badge shape="pill" color="debug" size="sm" icon="Zap">
        DEBUG
      </Badge>
      <Badge
        shape="pill"
        material="glass"
        color="secondary"
        size="sm"
        interactive
      >
        GLASS
      </Badge>
      <Badge shape="pill" material="holo" color="debug" size="sm" interactive>
        HOLO
      </Badge>
      <Badge material="solid" color="success" showDot pulseDot>
        GATEWAY ONLINE
      </Badge>
      <Badge material="paper" color="secondary">
        SEC-LVL-04
      </Badge>
      <Badge shape="pill" material="glass" color="secondary" size="xs">
        2026/2027
      </Badge>
      <Badge material="glass" color="primary" size="xs">
        jean.dupont
      </Badge>
    </StyledBadgeGallery>
  ),
};
