import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Guilloche } from "./Guilloche";
import { Card } from "~/components/atoms/Card/Card";

const meta: Meta<typeof Guilloche> = {
  title: "Atoms/Guilloche",
  component: Guilloche,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Guilloche Atom Component**

Anti-counterfeit mathematical engraving pattern overlay:
- **Variants**: \`blue-gold\`, \`emerald\`, \`violet\`, \`slate\`
- Generates parametric rosette, spirograph, and wave curves via SVG
- Designed as a transparent overlay layer for card and document backgrounds
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["blue-gold", "emerald", "violet", "slate"],
    },
    opacityClassName: {
      control: "text",
    },
  },
  decorators: [
    (Story) => (
      <div className="p-8 bg-[var(--md-sys-color-surface-container)] rounded-2xl flex items-center justify-center">
        <Card
          variant="blank"
          ratio="id-1"
          rounded="xl"
          className="w-full max-w-[430px] relative overflow-hidden"
        >
          <Story />
        </Card>
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Guilloche>;

export const BlueGold: Story = {
  args: {
    variant: "blue-gold",
    opacityClassName: "opacity-30",
  },
};

export const Emerald: Story = {
  args: {
    variant: "emerald",
    opacityClassName: "opacity-30",
  },
};

export const Violet: Story = {
  args: {
    variant: "violet",
    opacityClassName: "opacity-30",
  },
};

export const Slate: Story = {
  args: {
    variant: "slate",
    opacityClassName: "opacity-30",
  },
};

export const AllVariants: Story = {
  name: "Variant Comparison",
  render: () => (
    <div className="grid grid-cols-2 gap-4 p-4">
      {(["blue-gold", "emerald", "violet", "slate"] as const).map((v) => (
        <div key={v} className="flex flex-col items-center gap-1">
          <Card
            variant="blank"
            ratio="none"
            rounded="lg"
            className="w-48 h-28 relative overflow-hidden"
          >
            <Guilloche variant={v} opacityClassName="opacity-30" />
          </Card>
          <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-[var(--solarized-text)]">
            {v}
          </span>
        </div>
      ))}
    </div>
  ),
};
