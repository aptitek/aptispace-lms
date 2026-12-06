import type { Meta, StoryObj } from "@storybook/react-vite";
import { GalaxyBackdrop } from "./GalaxyBackdrop";

const meta = {
  title: "Atoms/GalaxyBackdrop",
  component: GalaxyBackdrop,
} satisfies Meta<typeof GalaxyBackdrop>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SixSpikesDefault: Story = {};
