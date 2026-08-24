import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardAvatar } from "./CardAvatar";

const meta: Meta<typeof CardAvatar> = {
  title: "Atoms/CardAvatar",
  component: CardAvatar,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    isGhost: {
      control: "boolean",
    },
    hasFramingGuides: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardAvatar>;

export const DefaultPlaceholder: Story = {
  args: {
    size: "md",
    hasFramingGuides: true,
  },
};

export const WithPhoto: Story = {
  args: {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    alt: "Élise Dupont",
    size: "md",
    hasFramingGuides: true,
  },
};

export const GhostSecurityPortrait: Story = {
  args: {
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    alt: "Élise Dupont Ghost",
    size: "sm",
    isGhost: true,
  },
};
