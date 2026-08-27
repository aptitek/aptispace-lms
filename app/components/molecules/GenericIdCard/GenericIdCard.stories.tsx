import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { GenericIdCard, type GenericIdCardProps } from "./GenericIdCard";
import { Avatar } from "~/components/atoms/Avatar";
import { Badge } from "~/components/atoms/Badge";
import { IcaoMrzZone } from "~/components/atoms/IcaoMrzZone/IcaoMrzZone";
import { Guilloche } from "~/components/atoms/Guilloche";

const StyledCredentialBody = styled("div", {
  base: {
    position: "relative",
    zIndex: 10,
    width: "full",
    height: "full",
    p: "4",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
});

const StyledCredentialHeader = styled("div", {
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
});

const StyledCredentialCenter = styled("div", {
  base: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    my: "1",
  },
});

const StyledChipSpacer = styled("div", {
  base: {
    width: "30%",
  },
});

const StyledCredentialInfo = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    flex: "1",
    pl: "2",
  },
});

const StyledAvatarGroup = styled("div", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "3",
  },
});

const StyledMrzWrapper = styled("div", {
  base: {
    width: "full",
  },
});

const StyledName = styled("span", {
  base: {
    fontSize: "xs",
    fontWeight: "bold",
    color: "fg.emphasized",
    textTransform: "uppercase",
  },
});

const StyledId = styled("span", {
  base: {
    fontSize: "3xs",
    fontFamily: "var(--font-mono)",
    color: "fg.muted",
  },
});

const StyledDept = styled("span", {
  base: {
    fontSize: "3xs",
    color: "fg.muted",
  },
});

const StyledCredentialFooter = styled("div", {
  base: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "3xs",
    fontFamily: "var(--font-mono)",
    color: "fg.muted",
  },
});

const StyledScaleDescription = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    gap: "2",
  },
});

const StyledScaleText = styled("span", {
  base: {
    fontSize: "xs",
    color: "fg.muted",
  },
});

const meta: Meta<typeof GenericIdCard> = {
  title: "Molecules/GenericIdCard",
  component: GenericIdCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**ISO/IEC 7810 ID-1 & ISO/IEC 7816-2 Standard Generic Card Component**

Conforms to physical smart card standards:
- **Card Substrate (ISO/IEC 7810 ID-1):** 85.60 mm × 53.98 mm, R 3.18 mm corner radius
- **Chip Slot & Contact Plate (ISO/IEC 7816-2):**
  - **Left Offset ($X_{\\min}$):** 10.25 mm
  - **Top Offset ($Y_{\\min}$):** 19.23 mm
  - **Nominal Milled Cavity:** 12.0 mm × 10.5 mm
  - **Contacts (C1–C8):** VCC, RST, CLK, RFU, GND, VPP, I/O, RFU
- **NFC Antenna (ISO/IEC 14443):** Concentric multi-turn resonant coil antenna
- **MRZ Zone (ICAO 9303 TD1):** 3 lines × 30 characters
        `,
      },
    },
    layout: "centered",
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
      description: "Display ICAO 9303 Part 5 TD1 MRZ zone",
    },
    showMrzValidation: {
      control: "boolean",
      description: "Display live ICAO 9303 checksum validation badge",
    },
    chipSide: {
      control: "radio",
      options: ["left", "right"],
    },
    rotation: {
      control: "radio",
      options: [0, 180],
    },
    chipType: {
      control: "radio",
      options: ["empty-cavity", "security-chip", "blueprint"],
    },
    chipFinish: {
      control: "select",
      options: ["gold", "silver", "bronze"],
    },
    chipPinCount: {
      control: "radio",
      options: [6, 8],
    },
    orientation: {
      control: "radio",
      options: ["landscape", "portrait"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "full", "physical"],
    },
    face: {
      control: "radio",
      options: ["recto", "verso"],
    },
    showDimensionsGuide: {
      control: "boolean",
    },
    rounded: {
      control: "boolean",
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
  render: (args: GenericIdCardProps) => <GenericIdCard {...args} />,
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
  render: (args: GenericIdCardProps) => <GenericIdCard {...args} />,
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
  render: (args: GenericIdCardProps) => <GenericIdCard {...args} />,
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
  render: (args: GenericIdCardProps) => <GenericIdCard {...args} />,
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
  render: (args: GenericIdCardProps) => <GenericIdCard {...args} />,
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
  render: (args: GenericIdCardProps) => <GenericIdCard {...args} />,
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
  render: (args: GenericIdCardProps) => (
    <StyledScaleDescription>
      <StyledScaleText>
        1:1 physical millimeter scale (Card: 85.60 mm × 53.98 mm • Chip: 10.25
        mm from left, 19.23 mm from top):
      </StyledScaleText>
      <GenericIdCard {...args} />
    </StyledScaleDescription>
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
  render: (args: GenericIdCardProps) => (
    <GenericIdCard {...args}>
      <Guilloche variant="blue-gold" opacityClassName="opacity-60" />
      <StyledCredentialBody>
        <StyledCredentialHeader>
          <Badge
            material="glass"
            color="secondary"
            size="xs"
            className="font-mono font-bold tracking-wider"
          >
            AptiSpace Institute
          </Badge>
          <Badge material="solid" color="primary" size="xs">
            2026-2027
          </Badge>
        </StyledCredentialHeader>

        <StyledCredentialCenter>
          <StyledChipSpacer />
          <StyledCredentialInfo>
            <StyledName>Alexandre Martin</StyledName>
            <StyledId>ID: STU-85605398</StyledId>
            <StyledDept>Computer Science & AI</StyledDept>
          </StyledCredentialInfo>
          <Avatar
            size="sm"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
            alt="Student portrait"
            hasFramingGuides
          />
        </StyledCredentialCenter>

        <StyledMrzWrapper>
          <IcaoMrzZone
            lines={[
              "I<UTOSTU856053987<<<<<<<<<<<<<<<",
              "9608246M2809014UTO<<<<<<<<<<<4",
              "MARTIN<<ALEXANDRE<<<<<<<<<<<<<",
            ]}
          />
        </StyledMrzWrapper>
      </StyledCredentialBody>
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
  render: (args: GenericIdCardProps) => (
    <GenericIdCard {...args}>
      <StyledCredentialBody>
        <StyledCredentialHeader>
          <Badge
            material="glass"
            color="secondary"
            size="xs"
            className="font-mono font-bold tracking-wider"
          >
            AptiSpace Institute
          </Badge>
        </StyledCredentialHeader>
        <StyledAvatarGroup>
          <Avatar
            size="sm"
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
            alt="Student portrait"
            hasFramingGuides
          />
          <StyledCredentialInfo>
            <StyledName>Alexandre Dupont</StyledName>
            <StyledId>STD-2025-8849</StyledId>
            <StyledDept>Cloud & AI Engineering</StyledDept>
          </StyledCredentialInfo>
        </StyledAvatarGroup>
        <StyledCredentialFooter>
          <span>HIGH-SECURITY TD1 CARD</span>
          <span>EXP: 2029-12-31</span>
        </StyledCredentialFooter>
      </StyledCredentialBody>
    </GenericIdCard>
  ),
};
