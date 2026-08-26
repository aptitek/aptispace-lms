import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardSecurityLayers } from "./CardSecurityLayers";
import { Card } from "~/components/atoms/Card";

const meta: Meta<typeof CardSecurityLayers> = {
  title: "Molecules/CardSecurityLayers",
  component: CardSecurityLayers,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**ID-1 Card Security Layers Molecule**

A modular, multi-layer container that orchestrates:
- **Guilloche Mathematical Background ("gavoche")**: High-resolution anti-counterfeit curves & rosettes
- **Micro-printing Band**: Continuous microtext security lines along substrate margins
- **Latent UV Watermark Layer**: Subtle geometric optical watermark grid
- **Holographic Security Seal Logo (OVD)**: Stamped diffraction grating badge with kinetic text ring
- **Holographic Optical Refraction Sheen & Specular Spotlight**: Prismatic interference overlay
        `,
      },
    },
  },
  argTypes: {
    preset: {
      control: "select",
      options: ["standard", "enhanced", "high-security", "kinegram", "custom"],
      description: "Predefined security configuration tier",
    },
    guillocheVariant: {
      control: "select",
      options: ["blue-gold", "emerald", "violet", "slate"],
      description: "Guilloche color variant",
    },
    showGuilloche: {
      control: "boolean",
      description: "Toggle Guilloche security background",
    },
    showMicrotext: {
      control: "boolean",
      description: "Toggle microtext security printing band",
    },
    showWatermark: {
      control: "boolean",
      description: "Toggle subtle watermark grid",
    },
    showHoloLogo: {
      control: "boolean",
      description: "Toggle Holographic Security Logo seal",
    },
    holoLogoPosition: {
      control: "select",
      options: ["top-right", "top-left", "bottom-right", "bottom-left", "center-right", "center"],
      description: "Placement position of the Holographic Security Logo",
    },
    showHoloOverlay: {
      control: "boolean",
      description: "Toggle full holographic optical rainbow sheen overlay",
    },
    holoStrength: {
      control: { type: "range", min: 0.5, max: 2, step: 0.1 },
      description: "Refraction sheen multiplier",
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardSecurityLayers>;

export const EnhancedTierWithHoloLogo: Story = {
  args: {
    preset: "enhanced",
    guillocheVariant: "blue-gold",
    holoLogoPosition: "top-right",
  },
  render: (args) => (
    <Card ratio="id-1" variant="blank" rounded="xl" className="w-80 shadow-xl relative overflow-hidden">
      <CardSecurityLayers {...args} />
      <div className="relative z-20 p-4 flex flex-col justify-between h-full">
        <span className="text-xs font-mono font-bold text-[var(--solarized-text)]">
          ENHANCED SECURITY ID-1
        </span>
        <span className="text-[10px] font-mono text-[var(--solarized-base01)]">
          Guilloche + Microtext + Holo Logo
        </span>
      </div>
    </Card>
  ),
};

export const HighSecurityTierWithRefraction: Story = {
  args: {
    preset: "high-security",
    guillocheVariant: "emerald",
    holoStrength: 1.2,
    holoLogoPosition: "top-right",
  },
  render: (args) => (
    <Card ratio="id-1" variant="blank" rounded="xl" className="w-80 shadow-xl relative overflow-hidden">
      <CardSecurityLayers {...args} />
      <div className="relative z-20 p-4 flex flex-col justify-between h-full">
        <span className="text-xs font-mono font-bold text-[var(--solarized-text)]">
          HIGH SECURITY CREDENTIAL
        </span>
        <span className="text-[10px] font-mono text-[var(--solarized-base01)]">
          Full Hologram Sheen + Watermark + Guilloche + OVD Logo
        </span>
      </div>
    </Card>
  ),
};

export const KinegramSecurityTier: Story = {
  args: {
    preset: "kinegram",
    guillocheVariant: "violet",
    holoLogoPosition: "center-right",
  },
  render: (args) => (
    <Card ratio="id-1" variant="blank" rounded="xl" className="w-80 shadow-xl relative overflow-hidden">
      <CardSecurityLayers {...args} />
      <div className="relative z-20 p-4 flex flex-col justify-between h-full">
        <span className="text-xs font-mono font-bold text-[var(--solarized-text)]">
          KINEGRAM PRISMATIC TIER
        </span>
        <span className="text-[10px] font-mono text-[var(--solarized-base01)]">
          Prismatic Facet Seal + Guilloche Lattice
        </span>
      </div>
    </Card>
  ),
};
