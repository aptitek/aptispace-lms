import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Electronics } from "./Electronics";
import { Card } from "~/components/atoms/Card/Card";

const meta: Meta<typeof Electronics> = {
  title: "Atoms/Electronics",
  component: Electronics,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Electronics Atom Component**

Unified electronic hardware rendering for smart card interfaces:
- **Types**: \`chip\` (ISO 7816 contact plate), \`nfc-circuit\` (resonant antenna coil), \`dual-interface\`, \`antenna\`, \`contact-plate\`, \`connector-bus\`
- **Finishes**: \`gold\`, \`silver\`, \`bronze\`, \`copper\`, \`cyan-laser\`
- **Connector System**: Extensible trace/bus routing between anchored pads
- Replaces the former standalone \`SecurityChip\` and \`NfcCircuit\` atoms
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    type: {
      control: "select",
      options: [
        "chip",
        "nfc-circuit",
        "dual-interface",
        "antenna",
        "contact-plate",
        "connector-bus",
      ],
    },
    finish: {
      control: "select",
      options: ["gold", "silver", "bronze", "copper", "cyan-laser"],
    },
    chipSide: {
      control: "radio",
      options: ["left", "right"],
    },
    pinCount: {
      control: "select",
      options: [6, 8],
    },
    turns: {
      control: { type: "range", min: 2, max: 6, step: 1 },
    },
    hasChipDie: { control: "boolean" },
    showBridgeJumper: { control: "boolean" },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "full"],
    },
  },
  decorators: [
    (Story) => (
      <div className="p-8 bg-[var(--md-sys-color-surface-container)] rounded-2xl flex items-center justify-center min-h-[300px]">
        <Card
          material="paper"
          ratio="id-1"
          rounded="xl"
          className="w-full max-w-[430px] h-[270px] relative"
        >
          <Story />
        </Card>
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Electronics>;

export const GoldChip: Story = {
  name: "Gold Contact Chip (ISO 7816)",
  args: {
    type: "chip",
    finish: "gold",
    pinCount: 8,
    size: "md",
  },
};

export const SilverChip: Story = {
  name: "Silver Contact Chip",
  args: {
    type: "chip",
    finish: "silver",
    pinCount: 8,
    size: "md",
  },
};

export const CopperNfc: Story = {
  name: "NFC Antenna Circuit (Copper)",
  args: {
    type: "nfc-circuit",
    finish: "copper",
    turns: 4,
    hasChipDie: true,
    showBridgeJumper: true,
    size: "full",
  },
};

export const CyanLaserNfc: Story = {
  name: "NFC Antenna (Cyan Laser)",
  args: {
    type: "nfc-circuit",
    finish: "cyan-laser",
    turns: 4,
    hasChipDie: true,
    showBridgeJumper: true,
    size: "full",
  },
};

export const DualInterface: Story = {
  name: "Dual Interface (Chip + NFC)",
  args: {
    type: "dual-interface",
    finish: "gold",
    chipSide: "left",
    pinCount: 8,
    turns: 4,
    hasChipDie: true,
    showBridgeJumper: true,
    size: "full",
  },
};

export const AllFinishes: Story = {
  name: "Finish Comparison",
  render: () => (
    <div className="flex flex-wrap items-center gap-6 p-6 bg-[var(--md-sys-color-surface-container)] rounded-2xl">
      {(["gold", "silver", "bronze", "copper", "cyan-laser"] as const).map(
        (finish) => (
          <div key={finish} className="flex flex-col items-center gap-1">
            <Electronics type="chip" finish={finish} size="lg" />
            <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-[var(--solarized-text)]">
              {finish}
            </span>
          </div>
        ),
      )}
    </div>
  ),
};

export const ConnectorBus: Story = {
  name: "Connector Bus Traces",
  args: {
    type: "connector-bus",
    finish: "copper",
    size: "full",
    connectors: [
      {
        id: "trace-1",
        from: { x: 10, y: 50 },
        to: { x: 90, y: 50 },
        pathType: "bus",
        finish: "copper",
        strokeWidth: 1.5,
        label: "DATA BUS",
      },
      {
        id: "trace-2",
        from: { x: 10, y: 30 },
        to: { x: 90, y: 30 },
        pathType: "orthogonal",
        finish: "gold",
        showVias: true,
        strokeWidth: 1,
        label: "VCC",
      },
    ],
  },
};
