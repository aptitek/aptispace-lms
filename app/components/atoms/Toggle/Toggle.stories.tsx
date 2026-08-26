import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Toggle, ZenithThemeToggle, LanguageToggle } from "./Toggle";
import { ThemeProvider } from "~/context/ThemeContext";

const meta: Meta<typeof Toggle> = {
  title: "Atoms/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Toggle Atom Component**

Unified toggle switch with multiple themed variants:
- **\`switch\`**: Material 3 standard switch with check indicator
- **\`zenith\`**: Celestial orbital arc theme toggle (Sun/Moon with stardust)
- **\`meridian\`**: Geographic language switcher with rotating flag pucks (FR / EN)
- **\`cyber\`**: Glowing sci-fi microswitch with zap icon
- **Exports**: \`Toggle\`, \`ZenithThemeToggle\`, \`LanguageSwitcher\`, \`LanguageToggle\`
        `,
      },
    },
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <ThemeProvider>
        <div className="p-8 flex items-center justify-center bg-[var(--md-sys-color-surface)]">
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
  argTypes: {
    variant: {
      control: "select",
      options: ["switch", "zenith", "meridian", "cyber"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Switch: Story = {
  args: {
    variant: "switch",
    size: "md",
    checked: false,
  },
};

export const Zenith: Story = {
  name: "Zenith (Theme Toggle)",
  render: () => <ZenithThemeToggle size="md" />,
};

export const ZenithWithLabels: Story = {
  name: "Zenith with Labels",
  render: () => <ZenithThemeToggle size="md" showLabels />,
};

export const Meridian: Story = {
  name: "Meridian (Language Switcher)",
  render: () => <LanguageToggle size="md" />,
};

export const Cyber: Story = {
  name: "Cyber (Sci-Fi)",
  args: {
    variant: "cyber",
    size: "md",
    checked: false,
  },
};

export const AllSizes: Story = {
  name: "Size Comparison",
  render: () => (
    <div className="flex items-center gap-8">
      <div className="flex flex-col items-center gap-2">
        <ZenithThemeToggle size="sm" />
        <span className="text-[9px] font-mono text-[var(--solarized-base01)]">
          SM
        </span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <ZenithThemeToggle size="md" />
        <span className="text-[9px] font-mono text-[var(--solarized-base01)]">
          MD
        </span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <ZenithThemeToggle size="lg" />
        <span className="text-[9px] font-mono text-[var(--solarized-base01)]">
          LG
        </span>
      </div>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-8 p-4 bg-[var(--md-sys-color-surface-container)] rounded-xl">
      <div className="flex flex-col items-center gap-2">
        <Toggle variant="switch" size="md" />
        <span className="text-[9px] font-mono text-[var(--solarized-base01)]">
          Switch
        </span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <ZenithThemeToggle size="md" />
        <span className="text-[9px] font-mono text-[var(--solarized-base01)]">
          Zenith
        </span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <LanguageToggle size="md" />
        <span className="text-[9px] font-mono text-[var(--solarized-base01)]">
          Meridian
        </span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle variant="cyber" size="md" />
        <span className="text-[9px] font-mono text-[var(--solarized-base01)]">
          Cyber
        </span>
      </div>
    </div>
  ),
};
