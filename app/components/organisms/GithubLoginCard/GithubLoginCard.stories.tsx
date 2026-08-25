import type { Meta, StoryObj } from "@storybook/react-vite";
import { GithubLoginCard } from "./GithubLoginCard";

const meta: Meta<typeof GithubLoginCard> = {
  title: "Organisms/GithubLoginCard",
  component: GithubLoginCard,
  tags: ["autodocs"],
  argTypes: {
    isLoading: { control: "boolean" },
    title: { control: "text" },
    subtitle: { control: "text" },
    onLogin: { action: "login clicked" },
    onGuestExplore: { action: "guest explore clicked" },
  },
};

export default meta;
type Story = StoryObj<typeof GithubLoginCard>;

export const Default: Story = {
  args: {
    isLoading: false,
  },
};

export const WithGuestOption: Story = {
  args: {
    isLoading: false,
    onGuestExplore: () => alert("Guest mode activated"),
  },
};

export const LoadingState: Story = {
  args: {
    isLoading: true,
  },
};
