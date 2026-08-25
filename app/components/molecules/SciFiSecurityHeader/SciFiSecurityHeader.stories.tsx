import type { Meta, StoryObj } from "@storybook/react-vite";
import { SciFiSecurityHeader } from "./SciFiSecurityHeader";

const meta: Meta<typeof SciFiSecurityHeader> = {
  title: "Molecules/SciFiSecurityHeader",
  component: SciFiSecurityHeader,
  tags: ["autodocs"],
  argTypes: {
    terminalId: { control: "text" },
    gatewayStatus: { control: "text" },
    nodeInfo: { control: "text" },
    isOnline: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof SciFiSecurityHeader>;

export const OnlineDefault: Story = {
  args: {
    terminalId: "TERMINAL // APTI-SEC-99",
    gatewayStatus: "GATEWAY ONLINE",
    nodeInfo: "EDGE NODE // WINTERCG-D1",
    isOnline: true,
  },
};

export const StandbyMode: Story = {
  args: {
    terminalId: "TERMINAL // APTI-SEC-01",
    gatewayStatus: "STANDBY",
    nodeInfo: "EDGE NODE // LOCAL-CACHE",
    isOnline: false,
  },
};
