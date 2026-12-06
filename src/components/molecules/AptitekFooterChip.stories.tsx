import type { Meta, StoryObj } from "@storybook/react-vite";
import { AptitekFooterChip } from "./AptitekFooterChip";

const meta = {
  title: "Molecules/AptitekFooterChip",
  component: AptitekFooterChip,
} satisfies Meta<typeof AptitekFooterChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
