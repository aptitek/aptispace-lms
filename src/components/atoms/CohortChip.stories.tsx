import type { Meta, StoryObj } from "@storybook/react-vite";
import { CohortChip } from "./CohortChip";

const meta: Meta<typeof CohortChip> = {
  title: "Atoms/CohortChip",
  component: CohortChip,
  args: {
    cohort: {
      id: "apt-26-m1",
      name: "M1 IA & Dev",
      code: "M1-IAD",
      memberCount: 32,
    },
    selected: false,
    onSelect: () => undefined,
  },
};

export default meta;
type Story = StoryObj<typeof CohortChip>;

export const Default: Story = {};
export const Selected: Story = {
  args: { selected: true },
};
