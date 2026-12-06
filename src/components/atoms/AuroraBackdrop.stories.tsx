import type { Meta, StoryObj } from "@storybook/react-vite";
import { AuroraBackdrop } from "./AuroraBackdrop";

const meta = {
  title: "Atoms/AuroraBackdrop",
  component: AuroraBackdrop,
  args: {
    themeMode: "dark",
  },
} satisfies Meta<typeof AuroraBackdrop>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Dark: Story = {};

export const LightFallback: Story = {
  args: {
    themeMode: "light",
    forceFallback: true,
  },
};
