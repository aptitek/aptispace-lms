import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { Electronics, type ElectronicsProps } from "./Electronics";
import { Card } from "~/components/atoms/Card/Card";

const StyledElectronicsWrapper = styled("div", {
  base: {
    p: "6",
    bg: "bg.surface",
    borderRadius: "2xl",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "300px",
  },
});

const StyledCardContainer = styled("div", {
  base: {
    width: "380px",
    height: "240px",
    position: "relative",
  },
});

const StyledComparisonGrid = styled("div", {
  base: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "6",
    p: "6",
    bg: "bg.surface",
    borderRadius: "2xl",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const StyledItemColumn = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2",
  },
});

const StyledCaption = styled("span", {
  base: {
    fontSize: "3xs",
    fontFamily: "var(--font-mono)",
    fontWeight: "bold",
    letterSpacing: "wider",
    textTransform: "uppercase",
    color: "fg.muted",
  },
});

const meta: Meta<typeof Electronics> = {
  title: "Atoms/Electronics",
  component: Electronics,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Electronics Atom Component**

Smart card hardware electronics simulator conforming to ISO/IEC 7816 contact standards and ISO/IEC 14443 contactless antenna standards:
- **Types**: \`chip\` (ISO 7816 contact plate), \`nfc-circuit\` (resonant antenna coil), \`dual-interface\`, \`antenna\`, \`contact-plate\`, \`connector-bus\`
- **Finishes**: \`gold\`, \`silver\`, \`bronze\`, \`copper\`, \`cyan-laser\`
- **Routing**: Trace/bus path routing between anchored contact pads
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
  render: (args: ElectronicsProps) => (
    <StyledElectronicsWrapper>
      <StyledCardContainer>
        <Card
          material="paper"
          ratio="id-1"
          rounded="xl"
          style={{ width: "100%", height: "100%" }}
        >
          <Electronics {...args} />
        </Card>
      </StyledCardContainer>
    </StyledElectronicsWrapper>
  ),
};

export const SilverChip: Story = {
  name: "Silver Contact Chip",
  args: {
    type: "chip",
    finish: "silver",
    pinCount: 8,
    size: "md",
  },
  render: (args: ElectronicsProps) => (
    <StyledElectronicsWrapper>
      <StyledCardContainer>
        <Card
          material="paper"
          ratio="id-1"
          rounded="xl"
          style={{ width: "100%", height: "100%" }}
        >
          <Electronics {...args} />
        </Card>
      </StyledCardContainer>
    </StyledElectronicsWrapper>
  ),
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
  render: (args: ElectronicsProps) => (
    <StyledElectronicsWrapper>
      <StyledCardContainer>
        <Card
          material="glass"
          ratio="id-1"
          rounded="xl"
          style={{ width: "100%", height: "100%" }}
        >
          <Electronics {...args} />
        </Card>
      </StyledCardContainer>
    </StyledElectronicsWrapper>
  ),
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
  render: (args: ElectronicsProps) => (
    <StyledElectronicsWrapper>
      <StyledCardContainer>
        <Card
          material="glass"
          ratio="id-1"
          rounded="xl"
          style={{ width: "100%", height: "100%" }}
        >
          <Electronics {...args} />
        </Card>
      </StyledCardContainer>
    </StyledElectronicsWrapper>
  ),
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
  render: (args: ElectronicsProps) => (
    <StyledElectronicsWrapper>
      <StyledCardContainer>
        <Card
          material="solid"
          ratio="id-1"
          rounded="xl"
          style={{ width: "100%", height: "100%" }}
        >
          <Electronics {...args} />
        </Card>
      </StyledCardContainer>
    </StyledElectronicsWrapper>
  ),
};

export const AllFinishes: Story = {
  name: "Finish Comparison",
  render: () => (
    <StyledComparisonGrid>
      {(["gold", "silver", "bronze", "copper", "cyan-laser"] as const).map(
        (finish) => (
          <StyledItemColumn key={finish}>
            <Electronics type="chip" finish={finish} size="lg" />
            <StyledCaption>{finish}</StyledCaption>
          </StyledItemColumn>
        ),
      )}
    </StyledComparisonGrid>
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
  render: (args: ElectronicsProps) => (
    <StyledElectronicsWrapper>
      <StyledCardContainer>
        <Card
          material="paper"
          ratio="id-1"
          rounded="xl"
          style={{ width: "100%", height: "100%" }}
        >
          <Electronics {...args} />
        </Card>
      </StyledCardContainer>
    </StyledElectronicsWrapper>
  ),
};
