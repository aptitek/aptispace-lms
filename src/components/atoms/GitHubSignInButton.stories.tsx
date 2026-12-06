import type { Meta, StoryObj } from "@storybook/react-vite";
import { GitHubSignInButton } from "./GitHubSignInButton";

const meta = {
  title: "Atoms/GitHubSignInButton",
  component: GitHubSignInButton,
} satisfies Meta<typeof GitHubSignInButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DisabledOffline: Story = {
  args: {
    disabled: true,
  },
};
