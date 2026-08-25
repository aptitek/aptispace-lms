import type { Meta, StoryObj } from "@storybook/react-vite";
import { OctocatIcon } from "./OctocatIcon";

const meta: Meta<typeof OctocatIcon> = {
  title: "Atoms/OctocatIcon",
  component: OctocatIcon,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
      description: "Size preset for the Octocat glyph",
    },
    variant: {
      control: "radio",
      options: ["solid", "glow"],
      description: "Visual glow preset for sci-fi theme",
    },
  },
};

export default meta;
type Story = StoryObj<typeof OctocatIcon>;

export const Default: Story = {
  args: {
    size: "md",
    variant: "solid",
    className: "text-[var(--solarized-base01)] dark:text-[var(--solarized-base1)]",
  },
};

export const SciFiCyanGlow: Story = {
  args: {
    size: "lg",
    variant: "glow",
    className: "text-[var(--solarized-cyan)]",
  },
};

export const SmallSolarizedBlue: Story = {
  args: {
    size: "sm",
    className: "text-[var(--solarized-blue)]",
  },
};

export const ExtraLargeSolarizedGold: Story = {
  args: {
    size: "xl",
    className: "text-[var(--solarized-yellow)]",
  },
};
