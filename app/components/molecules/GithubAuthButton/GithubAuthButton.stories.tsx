import type { Meta, StoryObj } from "@storybook/react-vite";
import { GithubAuthButton } from "./GithubAuthButton";

const meta: Meta<typeof GithubAuthButton> = {
  title: "Molecules/GithubAuthButton",
  component: GithubAuthButton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline"],
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
    },
    isLoading: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof GithubAuthButton>;

export const PrimaryDefault: Story = {
  args: {
    variant: "primary",
    size: "md",
  },
};

export const Large: Story = {
  args: {
    variant: "primary",
    size: "lg",
  },
};

export const LoadingState: Story = {
  args: {
    variant: "primary",
    size: "md",
    isLoading: true,
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    size: "md",
  },
};
