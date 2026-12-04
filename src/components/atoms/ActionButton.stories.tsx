import type { Meta, StoryObj } from "@storybook/react-vite";
import { ActionButton } from "./ActionButton";

const meta: Meta<typeof ActionButton> = {
  title: "Atoms/ActionButton",
  component: ActionButton,
  args: {
    label: "Synchroniser maintenant",
    tone: "primary",
  },
};

export default meta;
type Story = StoryObj<typeof ActionButton>;

export const Primary: Story = {};
export const Secondary: Story = {
  args: { tone: "secondary", label: "Annuler" },
};
export const Danger: Story = {
  args: { tone: "danger", label: "Révoquer les sessions" },
};
