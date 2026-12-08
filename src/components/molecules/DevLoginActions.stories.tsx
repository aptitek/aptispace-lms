import type { Meta, StoryObj } from "@storybook/react-vite";
import { DevLoginActions } from "./DevLoginActions";

const meta: Meta<typeof DevLoginActions> = {
  title: "Molecules/DevLoginActions",
  component: DevLoginActions,
  args: {
    disabled: false,
    onDevAptitekSignIn: () => undefined,
    onNewTeacherOnboarding: () => undefined,
  },
};

export default meta;
type Story = StoryObj<typeof DevLoginActions>;

export const Default: Story = {};
export const Disabled: Story = {
  args: { disabled: true },
};
