import type { Meta, StoryObj } from "@storybook/react-vite";
import { SecurityChip } from "./SecurityChip";

const meta: Meta<typeof SecurityChip> = {
  title: "Atoms/SecurityChip",
  component: SecurityChip,
  tags: ["autodocs"],
  argTypes: {
    finish: {
      control: "select",
      options: ["gold", "silver", "bronze"],
    },
    pinCount: {
      control: "select",
      options: [6, 8],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof SecurityChip>;

export const Gold8Pin: Story = {
  args: {
    finish: "gold",
    pinCount: 8,
    size: "md",
  },
};

export const Silver8Pin: Story = {
  args: {
    finish: "silver",
    pinCount: 8,
    size: "md",
  },
};

export const Gold6Pin: Story = {
  args: {
    finish: "gold",
    pinCount: 6,
    size: "md",
  },
};

export const AllFinishes: Story = {
  render: () => (
    <div className="flex items-center gap-6 p-4 bg-slate-900 rounded-xl">
      <SecurityChip finish="gold" size="lg" />
      <SecurityChip finish="silver" size="lg" />
      <SecurityChip finish="bronze" size="lg" />
    </div>
  ),
};
