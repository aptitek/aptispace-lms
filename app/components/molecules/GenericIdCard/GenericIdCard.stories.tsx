import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { GenericIdCard } from "./GenericIdCard";
import { Avatar } from "~/components/molecules/Avatar";
import { Badge } from "~/components/atoms/Badge";
import { IcaoMrzZone } from "~/components/atoms/IcaoMrzZone/IcaoMrzZone";
import { Guilloche } from "~/components/atoms/Guilloche";

const meta: Meta<typeof GenericIdCard> = {
  title: "Molecules/GenericIdCard",
  component: GenericIdCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**ISO/IEC 7810 ID-1 & ISO/IEC 7816-2 Standard Generic Card Component**

Conforms to physical standards:
- **Card Substrate (ISO/IEC 7810 ID-1):** 85.60 mm × 53.98 mm, R 3.18 mm corner radius, 0.76 mm thickness
- **Chip Slot & Contact Plate (ISO/IEC 7816-2):**
  - **Left Offset ($X_{\\min}$):** 10.25 mm (boundary 9.62 mm – 19.87 mm)
  - **Top Offset ($Y_{\\min}$):** 19.23 mm (contact zone 19.23 mm – 28.55 mm)
  - **Nominal Milled Cavity:** 12.0 mm × 10.5 mm
  - **Contacts (C1–C8):** C1 (VCC), C2 (RST), C3 (CLK), C4 (RFU), C5 (GND), C6 (VPP), C7 (I/O), C8 (RFU)
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["solid", "glass", "holo", "paper"],
      description: "Unified substrate material finish",
    },
    showChipSlot: {
      control: "boolean",
      description: "Enable ISO 7816-2 smart card contact chip slot feature",
    },
    showNfcCircuit: {
      control: "boolean",
      description: "Display NFC / RFID continuous resonant coil antenna",
    },
    nfcVariant: {
      control: "select",
      options: ["copper", "gold", "silver", "cyan-laser"],
      description: "Metallic trace finish of the NFC antenna",
    },
    nfcTurns: {
      control: { type: "range", min: 2, max: 6, step: 1 },
      description: "Number of concentric antenna coil loops",
    },
    showMrzSlot: {
      control: "boolean",
      description:
        "Display ICAO 9303 Part 5 TD1 (Type 1) MRZ zone (3 lines x 30 characters)",
    },
    showMrzValidation: {
      control: "boolean",
      description: "Display live ICAO 9303 checksum validation badge",
    },
    chipSide: {
      control: "radio",
      options: ["left", "right"],
      description: "Chip side placement (standard left vs 180° inverted right)",
    },
    rotation: {
      control: "radio",
      options: [0, 180],
      description:
        "Rotation angle (0° standard vs 180° reversed with chip on right)",
    },
    chipType: {
      control: "radio",
      options: ["empty-cavity", "security-chip", "blueprint"],
      description: "Chip cavity or active chip contact plate",
    },
    chipFinish: {
      control: "select",
      options: ["gold", "silver", "bronze"],
      description: "Chip metal finish when chipType is security-chip",
    },
    chipPinCount: {
      control: "radio",
      options: [6, 8],
      description: "Pin count (6 or 8 contacts)",
    },
    orientation: {
      control: "radio",
      options: ["landscape", "portrait"],
      description: "ISO/IEC 7810 orientation",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "full", "physical"],
      description: "Sizing preset or 1:1 physical millimeter scale",
    },
    face: {
      control: "radio",
      options: ["recto", "verso"],
      description: "Card side",
    },
    showDimensionsGuide: {
      control: "boolean",
      description: "Overlay ISO/IEC 7810 & 7816-2 measurement guidelines",
    },
    rounded: {
      control: "boolean",
      description: "Apply standard 3.18mm rounded corners",
    },
  },
};

export default meta;
type Story = StoryObj<typeof GenericIdCard>;

export const BlankEmptyCard: Story = {
  args: {
    variant: "paper",
    orientation: "landscape",
    size: "md",
    face: "recto",
    rounded: true,
  },
};

export const ChipSlotEmptyCavity: Story = {
  args: {
    variant: "paper",
    showChipSlot: true,
    chipType: "empty-cavity",
    orientation: "landscape",
    size: "md",
    face: "recto",
    rounded: true,
  },
};

export const ChipSlotWithGoldChip: Story = {
  args: {
    variant: "solid",
    showChipSlot: true,
    chipType: "security-chip",
    chipFinish: "gold",
    chipPinCount: 8,
    orientation: "landscape",
    size: "md",
    face: "recto",
    rounded: true,
  },
};

export const ChipSlotWithSilverChip: Story = {
  args: {
    variant: "solid",
    showChipSlot: true,
    chipType: "security-chip",
    chipFinish: "silver",
    chipPinCount: 6,
    orientation: "landscape",
    size: "md",
    face: "recto",
    rounded: true,
  },
};

export const TechnicalBlueprintWithChipSpec: Story = {
  args: {
    variant: "paper",
    showDimensionsGuide: true,
    showChipSlot: true,
    chipType: "blueprint",
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
};

export const ChipRotated180OnRight: Story = {
  args: {
    variant: "solid",
    showChipSlot: true,
    chipType: "security-chip",
    chipFinish: "gold",
    chipPinCount: 8,
    rotation: 180,
    orientation: "landscape",
    size: "md",
    face: "recto",
    rounded: true,
  },
};

export const TransparentWithNfcRotated180: Story = {
  args: {
    variant: "glass",
    showNfcCircuit: true,
    nfcVariant: "copper",
    nfcTurns: 4,
    showChipSlot: true,
    chipType: "security-chip",
    chipFinish: "gold",
    rotation: 180,
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
  render: (args) => (
    <div className="p-10 bg-gradient-to-tr from-slate-950 via-indigo-950 to-slate-900 rounded-3xl flex items-center justify-center">
      <GenericIdCard {...args} />
    </div>
  ),
};

export const BlankWithDimensionsGuide: Story = {
  args: {
    variant: "paper",
    showDimensionsGuide: true,
    showChipSlot: true,
    chipType: "empty-cavity",
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
};

export const EmbossedWithChipSlot: Story = {
  args: {
    variant: "solid",
    showChipSlot: true,
    chipType: "security-chip",
    chipFinish: "gold",
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
};

export const MatteFinish: Story = {
  args: {
    variant: "solid",
    showChipSlot: true,
    chipType: "empty-cavity",
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
};

export const GlossyPolycarbonate: Story = {
  args: {
    variant: "solid",
    showChipSlot: true,
    chipType: "security-chip",
    chipFinish: "gold",
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
};

export const GlassmorphismSubstrate: Story = {
  args: {
    variant: "glass",
    showChipSlot: true,
    chipType: "security-chip",
    chipFinish: "silver",
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
  render: (args) => (
    <div className="p-8 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
      <GenericIdCard {...args} />
    </div>
  ),
};

export const TransparentContactlessCard: Story = {
  args: {
    variant: "glass",
    nfcVariant: "copper",
    nfcTurns: 4,
    showChipSlot: false,
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
  render: (args) => (
    <div className="p-10 bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 rounded-3xl flex items-center justify-center">
      <GenericIdCard {...args} />
    </div>
  ),
};

export const TransparentWithGoldNfcAndChip: Story = {
  args: {
    variant: "glass",
    nfcVariant: "gold",
    nfcTurns: 4,
    showChipSlot: true,
    chipType: "security-chip",
    chipFinish: "gold",
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
  render: (args) => (
    <div className="p-10 bg-gradient-to-tr from-emerald-900 via-teal-900 to-slate-950 rounded-3xl flex items-center justify-center">
      <GenericIdCard {...args} />
    </div>
  ),
};

export const Td1Type1MrzSlot: Story = {
  args: {
    variant: "paper",
    showMrzSlot: true,
    orientation: "landscape",
    size: "md",
    face: "verso",
    rounded: true,
  },
};

export const Td1MrzWithValidation: Story = {
  args: {
    variant: "paper",
    showMrzSlot: true,
    showMrzValidation: true,
    mrzLines: [
      "I<UTOSTU856053987<<<<<<<<<<<<<<<",
      "9608246M2809014UTO<<<<<<<<<<<4",
      "MARTIN<<ALEXANDRE<<<<<<<<<<<<<",
    ],
    orientation: "landscape",
    size: "md",
    face: "verso",
    rounded: true,
  },
};

export const Td1MrzWithChipAndNfc: Story = {
  args: {
    variant: "glass",
    nfcVariant: "copper",
    nfcTurns: 4,
    showChipSlot: true,
    chipType: "security-chip",
    chipFinish: "gold",
    showMrzSlot: true,
    showMrzValidation: true,
    mrzLines: [
      "I<UTOSTU856053987<<<<<<<<<<<<<<<",
      "9608246M2809014UTO<<<<<<<<<<<4",
      "MARTIN<<ALEXANDRE<<<<<<<<<<<<<",
    ],
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
  render: (args) => (
    <div className="p-10 bg-gradient-to-tr from-slate-950 via-indigo-950 to-slate-900 rounded-3xl flex items-center justify-center">
      <GenericIdCard {...args} />
    </div>
  ),
};

export const Td1MrzTechnicalBlueprint: Story = {
  args: {
    variant: "holo",
    showChipSlot: true,
    chipType: "blueprint",
    showMrzSlot: true,
    mrzLines: [
      "I<UTOSTU856053987<<<<<<<<<<<<<<<",
      "9608246M2809014UTO<<<<<<<<<<<4",
      "MARTIN<<ALEXANDRE<<<<<<<<<<<<<",
    ],
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
};

export const PhysicalMillimeterScale: Story = {
  args: {
    variant: "paper",
    showChipSlot: true,
    chipType: "empty-cavity",
    orientation: "landscape",
    size: "physical",
    rounded: true,
  },
  render: (args) => (
    <div className="flex flex-col gap-2">
      <span className="text-xs text-neutral-500 dark:text-neutral-400">
        1:1 physical millimeter scale (Card: 85.60 mm × 53.98 mm • Chip: 10.25
        mm from left, 19.23 mm from top):
      </span>
      <GenericIdCard {...args} />
    </div>
  ),
};

export const SlottedCredentialExample: Story = {
  args: {
    variant: "solid",
    showChipSlot: true,
    chipType: "security-chip",
    chipFinish: "gold",
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
  render: (args) => (
    <GenericIdCard {...args}>
      <Guilloche variant="blue-gold" opacityClassName="opacity-60" />
      <div className="relative z-10 w-full h-full p-4 flex flex-col justify-between">
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <Badge
            material="glass"
            color="secondary"
            size="xs"
            className="font-mono font-bold tracking-wider"
          >
            AptiSpace Institute
          </Badge>
          <span className="text-[10px] font-mono font-bold bg-neutral-900 text-white px-2 py-0.5 rounded">
            2026-2027
          </span>
        </div>

        {/* Body with Photo and alignment next to standardized chip position */}
        <div className="flex items-center justify-between my-1">
          <div className="w-[30%]" />
          <div className="flex flex-col flex-1 pl-2">
            <span className="text-xs font-bold text-neutral-900 dark:text-neutral-50 uppercase">
              Alexandre Martin
            </span>
            <span className="text-[10px] font-mono text-neutral-600 dark:text-neutral-400">
              ID: STU-85605398
            </span>
            <span className="text-[9px] text-neutral-500">
              Computer Science & AI
            </span>
          </div>
          <Avatar
            size="sm"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
            alt="Student portrait"
            hasFramingGuides
          />
        </div>

        {/* Footer MRZ Zone */}
        <div className="w-full">
          <IcaoMrzZone
            lines={[
              "I<UTOSTU856053987<<<<<<<<<<<<<<<",
              "9608246M2809014UTO<<<<<<<<<<<4",
              "MARTIN<<ALEXANDRE<<<<<<<<<<<<<",
            ]}
          />
        </div>
      </div>
    </GenericIdCard>
  ),
};

export const HighSecurityWithHoloLogoAndGuilloche: Story = {
  args: {
    variant: "solid",
    showChipSlot: true,
    chipType: "security-chip",
    chipFinish: "gold",
    showSecurityLayers: true,
    securityPreset: "high-security",
    guillocheVariant: "blue-gold",
    showHoloLogo: true,
    holoLogoPosition: "top-right",
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
  render: (args) => (
    <GenericIdCard {...args}>
      <div className="relative z-20 w-full h-full p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <Badge
            material="glass"
            color="secondary"
            size="xs"
            className="font-mono font-bold tracking-wider"
          >
            AptiSpace Institute
          </Badge>
        </div>
        <div className="flex items-center gap-3">
          <Avatar
            size="sm"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
            alt="Student portrait"
            hasFramingGuides
          />
          <div className="flex flex-col">
            <span className="text-xs font-bold text-neutral-900 dark:text-neutral-50 uppercase">
              Alexandre Dupont
            </span>
            <span className="text-[10px] font-mono text-neutral-600 dark:text-neutral-300">
              STD-2025-8849
            </span>
            <span className="text-[9px] text-neutral-500">
              Cloud & AI Engineering
            </span>
          </div>
        </div>
        <div className="flex justify-between items-center text-[9px] font-mono text-neutral-500">
          <span>HIGH-SECURITY TD1 CARD</span>
          <span>EXP: 2029-12-31</span>
        </div>
      </div>
    </GenericIdCard>
  ),
};

export const KinegramPrismaticCard: Story = {
  args: {
    variant: "solid",
    showSecurityLayers: true,
    securityPreset: "kinegram",
    guillocheVariant: "violet",
    holoLogoPosition: "bottom-right",
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
  render: (args) => (
    <div className="p-8 bg-gradient-to-tr from-slate-950 via-purple-950 to-slate-900 rounded-3xl flex items-center justify-center">
      <GenericIdCard {...args}>
        <div className="relative z-20 w-full h-full p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <Badge
              material="glass"
              color="info"
              size="xs"
              className="font-mono font-bold tracking-wider"
            >
              Faculty of Science
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <Avatar size="sm" alt="Researcher portrait" hasFramingGuides />
            <div className="flex flex-col">
              <span className="text-xs font-bold text-neutral-900 dark:text-neutral-50 uppercase">
                Dr. E. Vance
              </span>
              <span className="text-[10px] font-mono text-cyan-300">
                OVD KINEGRAM TIER
              </span>
            </div>
          </div>
          <span className="text-[9px] font-mono text-neutral-400">
            SECURE ACCESS ID • LEVEL 4
          </span>
        </div>
      </GenericIdCard>
    </div>
  ),
};
