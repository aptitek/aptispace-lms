import type { Meta, StoryObj } from "@storybook/react-vite";
import { JwstCreditChip } from "./JwstCreditChip";

const meta = {
  title: "Molecules/JwstCreditChip",
  component: JwstCreditChip,
} satisfies Meta<typeof JwstCreditChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
