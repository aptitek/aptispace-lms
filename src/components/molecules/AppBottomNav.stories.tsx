import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { AppBottomNav } from "./AppBottomNav";

const meta: Meta<typeof AppBottomNav> = {
  title: "Molecules/AppBottomNav",
  component: AppBottomNav,
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={["/"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AppBottomNav>;

export const Default: Story = {
  args: {
    ariaLabel: "Primary navigation",
    items: [
      { to: "/", label: "Dashboard", icon: "dashboard" },
      { to: "/settings/preferences", label: "Settings", icon: "settings" },
      { to: "/settings/security", label: "Security", icon: "shield" },
    ],
  },
};
