import type { Meta, StoryObj } from "@storybook/react-vite";
import { SciFiAccessBadge } from "./SciFiAccessBadge";

const meta: Meta<typeof SciFiAccessBadge> = {
  title: "Atoms/SciFiAccessBadge",
  component: SciFiAccessBadge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["cyan", "blue", "green", "yellow", "orange", "magenta", "violet"],
    },
    size: {
      control: "radio",
      options: ["xs", "sm", "md"],
    },
    showDot: {
      control: "boolean",
    },
    pulseDot: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof SciFiAccessBadge>;

export const CyanClearance: Story = {
  args: {
    children: "SEC-LVL-04 // CADET",
    variant: "cyan",
    size: "sm",
    showDot: true,
    pulseDot: true,
  },
};

export const GreenOnline: Story = {
  args: {
    children: "GATEWAY ONLINE",
    variant: "green",
    size: "xs",
    showDot: true,
    pulseDot: true,
  },
};

export const OrangeWarning: Story = {
  args: {
    children: "QUANTUM SYNC REQUIRED",
    variant: "orange",
    size: "sm",
    showDot: true,
  },
};

export const VioletRank: Story = {
  args: {
    children: "CADET RANK // LVL 01",
    variant: "violet",
    size: "md",
    showDot: false,
  },
};
