import type { Meta, StoryObj } from "@storybook/react-vite";
import { AccordionSection } from "./AccordionSection";

const meta: Meta<typeof AccordionSection> = {
  title: "Molecules/AccordionSection",
  component: AccordionSection,
  args: {
    id: "schools",
    title: "Schools",
    summary: "Aptitek",
    count: 4,
    isOpen: true,
    onToggle: () => undefined,
    children: "Accordion panel content",
  },
};

export default meta;
type Story = StoryObj<typeof AccordionSection>;

export const Expanded: Story = {};
export const Collapsed: Story = {
  args: { isOpen: false },
};
