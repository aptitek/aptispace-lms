import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconAddButton } from "./IconAddButton";

const meta: Meta<typeof IconAddButton> = {
  title: "Atoms/IconAddButton",
  component: IconAddButton,
  args: {
    ariaLabel: "Add item",
    onClick: () => undefined,
  },
};

export default meta;
type Story = StoryObj<typeof IconAddButton>;

export const Default: Story = {};
