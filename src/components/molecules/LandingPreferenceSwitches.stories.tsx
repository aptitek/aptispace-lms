import type { Meta, StoryObj } from "@storybook/react-vite";
import { LandingPreferenceSwitches } from "./LandingPreferenceSwitches";

const meta = {
  title: "Molecules/LandingPreferenceSwitches",
  component: LandingPreferenceSwitches,
  args: {
    themeMode: "dark",
    locale: "en",
    effectsEnabled: true,
    onToggleTheme: () => {},
    onToggleLocale: () => {},
    onToggleEffects: () => {},
  },
} satisfies Meta<typeof LandingPreferenceSwitches>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DarkEnglish: Story = {};

export const LightFrench: Story = {
  args: {
    themeMode: "light",
    locale: "fr",
  },
};
