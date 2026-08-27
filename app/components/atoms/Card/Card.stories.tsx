import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { card } from "styled-system/recipes";
import { Card, type CardProps } from "./Card";

const StyledCardFrame = styled("div", {
  base: {
    width: "380px",
  },
});

const StyledTcgFrame = styled("div", {
  base: {
    width: "240px",
  },
});

const StyledMiniCardFrame = styled("div", {
  base: {
    height: "100px",
  },
});

const StyledCardContent = styled("div", {
  base: {
    p: "4",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    height: "full",
  },
});

const StyledCardCenterAlign = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "full",
  },
});

const StyledHeaderRow = styled("div", {
  base: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
});

const StyledCardTitle = styled("span", {
  base: {
    fontSize: "xs",
    fontFamily: "var(--font-mono)",
    fontWeight: "bold",
    letterSpacing: "widest",
    textTransform: "uppercase",
    color: "accent.default",
  },
});

const StyledCardSub = styled("span", {
  base: {
    fontSize: "2xs",
    fontFamily: "var(--font-mono)",
    color: "fg.muted",
  },
});

const StyledCardCenter = styled("div", {
  base: {
    textAlign: "center",
    fontSize: "sm",
    fontWeight: "bold",
    color: "fg.emphasized",
  },
});

const StyledCardFooter = styled("div", {
  base: {
    fontSize: "3xs",
    fontFamily: "var(--font-mono)",
    color: "fg.muted",
    textAlign: "right",
  },
});

const StyledGalleryGrid = styled("div", {
  base: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
    gap: "4",
    p: "4",
    width: "full",
    maxWidth: "600px",
  },
});

const StyledGradientBackground = styled("div", {
  base: {
    p: "8",
    borderRadius: "3xl",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const StyledFlipWrapper = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "2",
  },
});

const meta: Meta<typeof Card> = {
  title: "Atoms/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Card Atom Component**

Unified card substrate combining materials, standardized ratios, 3D hardware-accelerated flip, and interactive refraction:
- **Variants**: \`solid\`, \`glass\`, \`holo\`, \`paper\`
- **Colors & Tones**: \`primary\`, \`secondary\`, \`success\`, \`info\`, \`warning\`, \`error\`, \`debug\`, and spectrum colors
- **Ratios**: \`id-1\` (ISO 7810), \`tcg\` (Trading Card Game), \`video\` (16:9), \`square\`, \`none\`
- **Flip**: 3D hardware-accelerated flip with \`front\` / \`back\` children, keyboard accessible
- **Interactive**: Spotlight refraction following pointer for premium finish
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    material: {
      control: "select",
      options: card.variantMap.material,
    },
    color: {
      control: "select",
      options: card.variantMap.color,
    },
    ratio: {
      control: "select",
      options: card.variantMap.ratio,
    },
    orientation: {
      control: "radio",
      options: card.variantMap.orientation,
    },
    rounded: {
      control: "select",
      options: card.variantMap.rounded,
    },
    interactive: { control: "boolean" },
    refraction: { control: "boolean" },
    flip: { control: "boolean" },
    flipDirection: {
      control: "radio",
      options: card.variantMap.flipDirection,
    },
    flipTrigger: {
      control: "radio",
      options: card.variantMap.flipTrigger,
    },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const SolidId1: Story = {
  args: {
    ratio: "id-1",
    rounded: "xl",
    interactive: true,
    refraction: true,
  },
  render: (args: CardProps) => (
    <StyledCardFrame>
      <Card {...args}>
        <StyledCardContent>
          <StyledHeaderRow>
            <StyledCardTitle>AptiSpace ID</StyledCardTitle>
            <StyledCardSub>ISO 7810 ID-1</StyledCardSub>
          </StyledHeaderRow>
          <StyledCardCenter>Solid Material Finish</StyledCardCenter>
          <StyledCardFooter>2026-2027</StyledCardFooter>
        </StyledCardContent>
      </Card>
    </StyledCardFrame>
  ),
};

export const PaperTcg: Story = {
  args: {
    material: "paper",
    ratio: "tcg",
    rounded: "lg",
    interactive: true,
  },
  render: (args: CardProps) => (
    <StyledTcgFrame>
      <Card {...args}>
        <StyledCardContent>
          <StyledHeaderRow>
            <StyledCardTitle>Paper TCG</StyledCardTitle>
            <StyledCardSub>63mm × 88mm</StyledCardSub>
          </StyledHeaderRow>
          <StyledCardCenter>Trading Card Game Ratio</StyledCardCenter>
          <StyledCardFooter>Collectible Card</StyledCardFooter>
        </StyledCardContent>
      </Card>
    </StyledTcgFrame>
  ),
};

export const FlipCard: Story = {
  args: {
    flip: true,
    flipDirection: "horizontal",
    flipTrigger: "click",
    ratio: "id-1",
    material: "solid",
    rounded: "xl",
  },
  render: (args: CardProps) => (
    <StyledFlipWrapper>
      <StyledCardSub>Click card to flip</StyledCardSub>
      <StyledCardFrame>
        <Card
          {...args}
          front={
            <StyledCardContent>
              <StyledHeaderRow>
                <StyledCardTitle>RECTO</StyledCardTitle>
                <StyledCardSub>ID-1</StyledCardSub>
              </StyledHeaderRow>
              <StyledCardCenter>Front Face — Click to Flip</StyledCardCenter>
              <StyledCardFooter>Smart Card Face</StyledCardFooter>
            </StyledCardContent>
          }
          back={
            <StyledCardContent>
              <StyledHeaderRow>
                <StyledCardTitle>VERSO</StyledCardTitle>
                <StyledCardSub>ICAO TD1</StyledCardSub>
              </StyledHeaderRow>
              <StyledCardCenter>Back Face — MRZ Zone</StyledCardCenter>
              <StyledCardFooter>Machine Readable Zone</StyledCardFooter>
            </StyledCardContent>
          }
        />
      </StyledCardFrame>
    </StyledFlipWrapper>
  ),
};

export const MaterialGallery: Story = {
  render: () => {
    const materials = ["solid", "glass", "holo", "paper"] as const;
    return (
      <StyledGalleryGrid>
        {materials.map((m) => (
          <StyledMiniCardFrame key={m}>
            <Card material={m} ratio="none" rounded="lg" interactive>
              <StyledCardCenterAlign>
                <StyledCardTitle>{m}</StyledCardTitle>
              </StyledCardCenterAlign>
            </Card>
          </StyledMiniCardFrame>
        ))}
      </StyledGalleryGrid>
    );
  },
};

export const GlassOnSurface: Story = {
  render: () => (
    <StyledGradientBackground>
      <StyledCardFrame>
        <Card material="glass" ratio="id-1" rounded="xl" refraction interactive>
          <StyledCardContent>
            <StyledHeaderRow>
              <StyledCardTitle>Glass Substrate</StyledCardTitle>
              <StyledCardSub>Backdrop Blur</StyledCardSub>
            </StyledHeaderRow>
            <StyledCardCenter>Glassmorphism Translucent Card</StyledCardCenter>
            <StyledCardFooter>Caelestia Engine</StyledCardFooter>
          </StyledCardContent>
        </Card>
      </StyledCardFrame>
    </StyledGradientBackground>
  ),
};
