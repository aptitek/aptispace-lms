import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import { Icon, type IconProps } from "./Icon";
import { ALL_COMPONENT_SIZES } from "~/types/sizes";

const meta: Meta<typeof Icon> = {
  title: "Atoms/Icon",
  component: Icon,
  tags: ["autodocs"],
  argTypes: {
    name: {
      control: "text",
      description: "Lucide icon identifier name",
    },
    size: {
      control: "select",
      options: ALL_COMPONENT_SIZES,
      description: "Standard design system sizing tier",
    },
    strokeWidth: {
      control: { type: "range", min: 1, max: 3, step: 0.5 },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Icon>;

export const Default: Story = {
  args: {
    name: "Sparkles",
    size: "md",
  },
  render: (args: IconProps) => <Icon {...args} />,
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      {ALL_COMPONENT_SIZES.map((size) => (
        <div key={size} className="flex flex-col items-center gap-1">
          <Icon name="Shield" size={size} />
          <span className="text-xs font-mono">{size}</span>
        </div>
      ))}
    </div>
  ),
};

export const PopularIcons: Story = {
  render: () => {
    const popular = [
      "Sparkles",
      "Shield",
      "GraduationCap",
      "LogOut",
      "UserCheck",
      "CreditCard",
      "Palette",
      "Terminal",
      "Check",
      "X",
    ];
    return (
      <div className="flex items-center gap-4 flex-wrap">
        {popular.map((name) => (
          <div
            key={name}
            className="flex flex-col items-center p-3 border border-[var(--colors-border-default)] rounded-lg gap-2"
          >
            <Icon name={name} size="lg" />
            <span className="text-xs font-mono">{name}</span>
          </div>
        ))}
      </div>
    );
  },
};
