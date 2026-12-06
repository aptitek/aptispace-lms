import type { Meta, StoryObj } from "@storybook/react-vite";
import { LandingNavRail } from "./LandingNavRail";

const meta = {
  title: "Organisms/LandingNavRail",
  component: LandingNavRail,
  args: {
    themeMode: "dark",
    locale: "en",
    effectsEnabled: true,
    status: "synced",
    pendingCount: 0,
    incidentCount: 0,
    isCenterOpen: false,
    onToggleTheme: () => {},
    onToggleLocale: () => {},
    onToggleEffects: () => {},
    onOpenCenter: () => {},
  },
} satisfies Meta<typeof LandingNavRail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Nominal: Story = {};

export const WithIncident: Story = {
  args: {
    status: "incident",
    incidentCount: 2,
  },
};
