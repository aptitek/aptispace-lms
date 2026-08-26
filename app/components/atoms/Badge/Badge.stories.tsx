import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge, PillBadge, SciFiAccessBadge, AcademicYearBadge, UsernameBadge } from "./Badge";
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
- **Variants**: \`primary\`, \`secondary\`, \`outline\`, \`subtle\`, \`glass\`, \`scifi\`
- **Tones**: \`default\`, \`gold\`, \`cyan\`, \`green\`, \`danger\`, \`violet\`, \`magenta\`
- **Link**: Supply \`href\` to render as an accessible \`<a>\` tag with tactile hover
- **Image**: Supply \`imageSrc\` with \`imagePosition="left"|"right"\` for inline brand logos
- **Pill Shape**: Optional \`pill={true}\` for smooth rounded-full geometry
- **Animation**: Micro-tactile hover feedback and pulsing status dots
- **Compat Exports**: \`PillBadge\`, \`SciFiAccessBadge\`, \`AcademicYearBadge\`, \`UsernameBadge\`
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "subtle", "glass", "scifi"],
    },
    tone: {
      control: "select",
      options: ["default", "gold", "cyan", "green", "danger", "violet", "magenta"],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg"],
    },
    pill: { control: "boolean" },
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
    tone: "default",
    size: "sm",
  },
};

export const GoldAdmin: Story = {
  args: {
    children: "Administrator",
    variant: "subtle",
    tone: "gold",
    icon: <Shield size={12} />,
    pill: true,
  },
};

export const LiquidGlass: Story = {
  args: {
    children: "Verified ID",
    variant: "glass",
    tone: "cyan",
    icon: <Cpu size={12} />,
    pill: true,
  },
};

export const CyanStudent: Story = {
  args: {
    children: "Student Cadet",
    variant: "scifi",
    tone: "cyan",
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
    pill: true,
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
    tone: "cyan",
    pill: true,
    size: "md",
  },
};

export const ToneCollection: Story = {
  name: "All Tones & Variants",
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-6 rounded-2xl bg-[var(--md-sys-color-surface-container)]">
      <PillBadge variant="cyan" size="sm" showDot pulseDot>
        CYAN
      </PillBadge>
      <PillBadge variant="gold" size="sm" icon={<Shield size={12} />}>
        GOLD
      </PillBadge>
      <PillBadge variant="green" size="sm" icon={<Star size={12} />}>
        GREEN
      </PillBadge>
      <PillBadge variant="magenta" size="sm" icon={<Sparkles size={12} />}>
        MAGENTA
      </PillBadge>
      <PillBadge variant="violet" size="sm" icon={<Zap size={12} />}>
        VIOLET
      </PillBadge>
      <PillBadge variant="glass" size="sm" interactive>
        GLASS
      </PillBadge>
      <SciFiAccessBadge variant="green" showDot pulseDot>
        GATEWAY ONLINE
      </SciFiAccessBadge>
      <SciFiAccessBadge variant="cyan">
        SEC-LVL-04
      </SciFiAccessBadge>
      <AcademicYearBadge year="2026/2027" />
      <UsernameBadge username="jean.dupont" />
    </div>
  ),
};
