import type { Meta, StoryObj } from "@storybook/react-vite";
import { LandingAuthCard } from "./LandingAuthCard";

const meta = {
  title: "Organisms/LandingAuthCard",
  component: LandingAuthCard,
  args: {
    isOffline: false,
  },
} satisfies Meta<typeof LandingAuthCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Offline: Story = {
  args: {
    isOffline: true,
  },
};
