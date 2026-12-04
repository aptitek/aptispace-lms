import type { Meta, StoryObj } from "@storybook/react-vite";
import { SystemStatusBadge } from "./SystemStatusBadge";

const meta: Meta<typeof SystemStatusBadge> = {
  title: "Molecules/SystemStatusBadge",
  component: SystemStatusBadge,
  args: {
    status: "synced",
    pendingCount: 0,
    incidentCount: 0,
    isCenterOpen: false,
    onOpenCenter: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof SystemStatusBadge>;

export const Synced: Story = {};
export const OfflinePending: Story = {
  args: { status: "offline", pendingCount: 4 },
};
export const IncidentActive: Story = {
  args: { status: "incident", incidentCount: 2 },
};
