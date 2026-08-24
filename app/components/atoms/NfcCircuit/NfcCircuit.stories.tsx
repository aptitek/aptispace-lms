import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { NfcCircuit } from "./NfcCircuit";
import { Id1Ratio } from "~/components/atoms/Id1Ratio/Id1Ratio";

const meta: Meta<typeof NfcCircuit> = {
  title: "Atoms/NfcCircuit",
  component: NfcCircuit,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**NFC / RFID Resonant Antenna Circuit Atom (ISO/IEC 14443 / ISO/IEC 15693 / 13.56 MHz Standard)**

Conforms to contactless smart card physical antenna topology:
- **Continuous Spiral Coil:** Mathematically calculated rectangular spiral loops with rounded corners and seamless inward steps.
- **Dielectric Crossover Jumper:** Insulated bridge connecting inner turn to return feed via laser-drilled conductive contact vias.
- **Inductive Coupling Booster:** Secondary micro-coil surrounding the silicon IC microchip module die and wire bonding pads.
- **Applications:** Designed for transparent and semi-transparent polycarbonate/PVC contactless cards.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["copper", "gold", "silver", "cyan-laser"],
      description: "Metallic trace conductive finish",
    },
    chipSide: {
      control: "radio",
      options: ["left", "right"],
      description: "Position of the chip coupling loop (matches ISO/IEC 7816-2 chip slot)",
    },
    turns: {
      control: { type: "range", min: 2, max: 6, step: 1 },
      description: "Number of concentric antenna coil loops",
    },
    hasChipDie: {
      control: "boolean",
      description: "Display silicon microchip IC die and wire bonds",
    },
    showBridgeJumper: {
      control: "boolean",
      description: "Display insulated crossover bridge trace",
    },
    showCouplingLoop: {
      control: "boolean",
      description: "Display secondary chip coupling loop",
    },
    opacityClassName: {
      control: "text",
      description: "Tailwind opacity class",
    },
  },
  decorators: [
    (Story) => (
      <div className="p-8 bg-neutral-900 rounded-2xl flex items-center justify-center">
        <Id1Ratio size="md" className="bg-neutral-950/80 border border-white/10 shadow-2xl relative">
          <Story />
        </Id1Ratio>
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NfcCircuit>;

export const CopperCoil: Story = {
  args: {
    variant: "copper",
    turns: 4,
    hasChipDie: true,
    showBridgeJumper: true,
    showCouplingLoop: true,
    opacityClassName: "opacity-90",
  },
};

export const GoldCoil: Story = {
  args: {
    variant: "gold",
    turns: 4,
    hasChipDie: true,
    showBridgeJumper: true,
    showCouplingLoop: true,
    opacityClassName: "opacity-95",
  },
};

export const SilverCoil: Story = {
  args: {
    variant: "silver",
    turns: 4,
    hasChipDie: true,
    showBridgeJumper: true,
    showCouplingLoop: true,
    opacityClassName: "opacity-90",
  },
};

export const CyanLaserFuturistic: Story = {
  args: {
    variant: "cyan-laser",
    turns: 4,
    hasChipDie: true,
    showBridgeJumper: true,
    showCouplingLoop: true,
    opacityClassName: "opacity-100",
  },
};

export const TransparentCardDemo: Story = {
  args: {
    variant: "copper",
    turns: 4,
    hasChipDie: true,
    showBridgeJumper: true,
    showCouplingLoop: true,
    opacityClassName: "opacity-90",
  },
  render: (args) => (
    <div className="p-10 bg-gradient-to-tr from-violet-600 via-indigo-600 to-blue-500 rounded-3xl flex items-center justify-center">
      <Id1Ratio
        size="md"
        className="backdrop-blur-xl bg-white/20 dark:bg-black/30 border border-white/40 dark:border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] relative overflow-hidden"
      >
        <NfcCircuit {...args} />
        <div className="relative z-10 w-full h-full p-6 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold tracking-widest text-white/90 uppercase">
              AptiSpace ClearPass
            </span>
            <span className="text-[10px] font-mono bg-white/20 text-white px-2 py-0.5 rounded backdrop-blur-sm">
              NFC 13.56 MHz
            </span>
          </div>

          <div className="flex flex-col">
            <span className="text-sm font-mono font-bold text-white tracking-wider">
              •••• •••• •••• 7810
            </span>
            <span className="text-[10px] font-sans text-white/70 uppercase tracking-widest mt-1">
              Contactless NFC ID-1
            </span>
          </div>
        </div>
      </Id1Ratio>
    </div>
  ),
};
