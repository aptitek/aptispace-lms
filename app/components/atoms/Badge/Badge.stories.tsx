import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";
import { Sparkles, Shield, Cpu } from "lucide-react";

const meta: Meta<typeof Badge> = {
  title: "Atoms/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Badge Atom Component**

Standardized semantic badges for states, categories, and role tags:
- **Variants**: \`default\`, \`gold\`, \`success\`, \`outline\`, \`cyan\`, \`glass\`, \`magenta\`, \`violet\`
- **Pill Shape**: Optional \`pill={true}\` for smooth rounded-full geometry
- **Animation**: Micro-tactile hover feedback
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "gold",
        "success",
        "outline",
        "cyan",
        "glass",
        "magenta",
        "violet",
      ],
    },
    size: {
      control: "select",
      options: ["sm", "md"],
    },
    pill: { control: "boolean" },
    children: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    children: "Badge",
    variant: "default",
    size: "sm",
  },
};

export const GoldAdmin: Story = {
  args: {
    children: "Administrator",
    variant: "gold",
    icon: <Shield size={12} />,
    pill: true,
  },
};

export const LiquidGlass: Story = {
  args: {
    children: "Verified ID",
    variant: "glass",
    icon: <Cpu size={12} />,
    pill: true,
  },
};

export const CyanStudent: Story = {
  args: {
    children: "Student Cadet",
    variant: "cyan",
    icon: <Sparkles size={12} />,
    pill: true,
  },
};
