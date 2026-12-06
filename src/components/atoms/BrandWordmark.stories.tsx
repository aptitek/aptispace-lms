import type { Meta, StoryObj } from "@storybook/react-vite";
import { BrandWordmark } from "./BrandWordmark";

const meta = {
  title: "Atoms/BrandWordmark",
  component: BrandWordmark,
} satisfies Meta<typeof BrandWordmark>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
