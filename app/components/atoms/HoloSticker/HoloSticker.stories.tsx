import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { HoloSticker } from "./HoloSticker";

const meta: Meta<typeof HoloSticker> = {
  title: "Atoms/HoloSticker",
  component: HoloSticker,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**HoloSticker Atom Component**

Lightweight wrapper around the \`holographic-sticker\` library:
- **Refraction**: Pointer-following prismatic refraction overlay
- **Spotlight**: Dynamic specular spotlight tracking
- **Glare**: Frosted glare effect on hover
- **Tilt**: Optional 3D perspective tilt on pointer move
- **Custom Patterns**: Supply \`patternUrl\` and \`maskUrl\` for custom diffraction textures
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    refractionStrength: {
      control: { type: "range", min: 0.2, max: 3, step: 0.1 },
    },
    spotlightIntensity: {
      control: { type: "range", min: 0.2, max: 3, step: 0.1 },
    },
    tilt: { control: "boolean" },
    showRefraction: { control: "boolean" },
    showSpotlight: { control: "boolean" },
    showGlare: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof HoloSticker>;

export const Default: Story = {
  args: {
    refractionStrength: 1,
    spotlightIntensity: 1,
    tilt: true,
    showRefraction: true,
    showSpotlight: true,
    showGlare: true,
  },
  render: (args) => (
    <HoloSticker
      {...args}
      className="w-32 h-32"
      aria-label="Holographic sticker demo"
    >
      <div className="w-full h-full bg-gradient-to-br from-[var(--solarized-cyan)] to-[var(--solarized-blue)] rounded-2xl flex items-center justify-center">
        <span className="text-xs font-mono font-bold tracking-widest uppercase text-[var(--solarized-base3)]">
          HOLO
        </span>
      </div>
    </HoloSticker>
  ),
};

export const SecuritySeal: Story = {
  name: "Security Seal Badge",
  args: {
    refractionStrength: 1.5,
    spotlightIntensity: 1.2,
    tilt: true,
    showRefraction: true,
    showSpotlight: true,
    showGlare: true,
  },
  render: (args) => (
    <HoloSticker
      {...args}
      className="w-20 h-20"
      roundedClassName="rounded-full"
      aria-label="Security seal"
    >
      <div className="w-full h-full bg-gradient-to-br from-[var(--solarized-yellow)] via-[var(--solarized-orange)] to-[var(--solarized-red)] rounded-full flex items-center justify-center">
        <span className="text-[10px] font-mono font-bold text-[var(--solarized-base03)] tracking-wider">
          OVD
        </span>
      </div>
    </HoloSticker>
  ),
};

export const NoTilt: Story = {
  name: "Flat (No Tilt)",
  args: {
    tilt: false,
    showRefraction: true,
    showSpotlight: true,
    showGlare: true,
  },
  render: (args) => (
    <HoloSticker
      {...args}
      className="w-40 h-24"
      aria-label="Flat holographic sticker"
    >
      <div className="w-full h-full bg-gradient-to-r from-[var(--solarized-violet)] to-[var(--solarized-magenta)] rounded-2xl flex items-center justify-center">
        <span className="text-xs font-mono font-bold text-[var(--solarized-base3)]">
          FLAT HOLO
        </span>
      </div>
    </HoloSticker>
  ),
};
