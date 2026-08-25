import type { Meta, StoryObj } from "@storybook/react-vite";
import { ZenithThemeToggle, type ZenithThemeToggleProps } from "./ZenithThemeToggle";
import { ThemeProvider } from "~/context/ThemeContext";

const meta: Meta<typeof ZenithThemeToggle> = {
  title: "Atoms/ZenithThemeToggle",
  component: ZenithThemeToggle,
  tags: ["autodocs"],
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
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    isDark: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
    showLabels: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof ZenithThemeToggle>;

export const DefaultInteractive: Story = {
  render: (args: ZenithThemeToggleProps) => <ZenithThemeToggle {...args} />,
};

export const LightModeSolarZenith: Story = {
  args: {
    isDark: false,
    size: "md",
  },
};

export const DarkModeLunarZenith: Story = {
  args: {
    isDark: true,
    size: "md",
  },
};

export const AllSizesComparison: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <ZenithThemeToggle size="sm" />
      <ZenithThemeToggle size="md" />
      <ZenithThemeToggle size="lg" />
    </div>
  ),
};

export const WithLabels: Story = {
  args: {
    size: "md",
    showLabels: true,
  },
};
