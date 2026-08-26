import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";
import { Sparkles, Shield, Cpu, Zap, Star } from "lucide-react";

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
- **Variants**: \`solid\`, \`primary\`, \`secondary\`, \`outline\`, \`subtle\`, \`glass\`, \`scifi\`, \`holo\`
- **Tones**: \`primary\`, \`secondary\`, \`success\`, \`info\`, \`warning\`, \`error\`, \`debug\`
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
    variant: {
      control: "select",
      options: [
        "solid",
        "primary",
        "secondary",
        "outline",
        "subtle",
        "glass",
        "scifi",
        "holo",
      ],
    },
    tone: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "success",
        "info",
        "warning",
        "error",
        "debug",
      ],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg"],
    },
    shape: {
      control: "select",
      options: ["rounded", "pill", "square", "squircle"],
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
    variant: "subtle",
    tone: "primary",
    size: "sm",
    shape: "rounded",
  },
};

export const WarningAdmin: Story = {
  args: {
    children: "Administrator",
    variant: "subtle",
    tone: "warning",
    icon: <Shield size={12} />,
    shape: "pill",
  },
};

export const LiquidGlass: Story = {
  args: {
    children: "Verified ID",
    variant: "glass",
    tone: "secondary",
    icon: <Cpu size={12} />,
    shape: "pill",
  },
};

export const HoloBadge: Story = {
  args: {
    children: "Holographic",
    variant: "holo",
    tone: "debug",
    icon: <Sparkles size={12} />,
    shape: "pill",
  },
};

export const SquircleBadge: Story = {
  args: {
    children: "Squircle Badge",
    variant: "subtle",
    tone: "debug",
    shape: "squircle",
  },
};

export const SecondaryStudent: Story = {
  args: {
    children: "Student Cadet",
    variant: "scifi",
    tone: "secondary",
    icon: <Sparkles size={12} />,
    showDot: true,
    pulseDot: true,
  },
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
};

export const ImageLeft: Story = {
  name: "Image Left Position",
  args: {
    children: "AptiSpace",
    imageSrc: "/aptitek-logo.svg",
    imageAlt: "Logo",
    imagePosition: "left",
    variant: "subtle",
    tone: "secondary",
    shape: "pill",
    size: "md",
  },
};

export const ToneCollection: Story = {
  name: "All Tones & Variants",
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-6 rounded-2xl bg-[var(--md-sys-color-surface-container)]">
      <Badge shape="pill" tone="secondary" size="sm" showDot pulseDot>
        SECONDARY
      </Badge>
      <Badge shape="pill" tone="warning" size="sm" icon={<Shield size={12} />}>
        WARNING
      </Badge>
      <Badge shape="pill" tone="success" size="sm" icon={<Star size={12} />}>
        SUCCESS
      </Badge>
      <Badge shape="pill" tone="info" size="sm" icon={<Sparkles size={12} />}>
        INFO
      </Badge>
      <Badge shape="pill" tone="debug" size="sm" icon={<Zap size={12} />}>
        DEBUG
      </Badge>
      <Badge
        shape="pill"
        variant="glass"
        tone="secondary"
        size="sm"
        interactive
      >
        GLASS
      </Badge>
      <Badge shape="pill" variant="holo" tone="debug" size="sm" interactive>
        HOLO
      </Badge>
      <Badge variant="scifi" tone="success" showDot pulseDot>
        GATEWAY ONLINE
      </Badge>
      <Badge variant="scifi" tone="secondary">
        SEC-LVL-04
      </Badge>
      <Badge
        shape="pill"
        variant="subtle"
        tone="secondary"
        size="xs"
        className="font-mono font-bold tracking-widest"
      >
        2026/2027
      </Badge>
      <Badge variant="subtle" tone="primary" size="xs" className="font-mono">
        jean.dupont
      </Badge>
    </div>
  ),
};
