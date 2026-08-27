import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import {
  AntigravityBackground,
  type AntigravityBackgroundProps,
} from "./AntigravityBackground";

const StyledContainer = styled("div", {
  base: {
    position: "relative",
    width: "full",
    minHeight: "400px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "2xl",
    overflow: "hidden",
    p: "8",
    bg: "bg.canvas",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const StyledCard = styled("div", {
  base: {
    position: "relative",
    zIndex: 10,
    p: "6",
    borderRadius: "xl",
    bg: "caelestia.glassBg",
    borderColor: "caelestia.glassBorder",
    borderWidth: "1px",
    borderStyle: "solid",
    backdropFilter: "blur(16px)",
    textAlign: "center",
    maxWidth: "400px",
  },
});

const StyledTitle = styled("h3", {
  base: {
    fontSize: "lg",
    fontWeight: "bold",
    color: "fg.emphasized",
    mb: "2",
  },
});

const StyledText = styled("p", {
  base: {
    fontSize: "sm",
    color: "fg.default",
    opacity: 0.8,
  },
});

const meta: Meta<typeof AntigravityBackground> = {
  title: "Atoms/AntigravityBackground",
  component: AntigravityBackground,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**AntigravityBackground Atom Component**

Hardware-accelerated HTML5 Canvas starfield warp simulation:
- **Depth & FOV**: 3D perspective projection with focal parallax offset.
- **Micro-Twinkle**: Deterministic pseudo-random twinkling and concave 4-point star rendering.
- **Adaptive Palette**: Dynamically syncs with active Panda theme tokens (Solarized, Standard, Dev).
- **Interactive**: Mouse movement imparts fluid inertia and directional focal tracking.
        `,
      },
    },
    layout: "fullscreen",
  },
  argTypes: {
    particleCount: {
      control: { type: "range", min: 10, max: 200, step: 5 },
      description: "Number of concurrent stellar particles",
    },
    speed: {
      control: { type: "range", min: 0.2, max: 5, step: 0.2 },
      description: "Warp flight velocity multiplier",
    },
    enableMouseInteraction: {
      control: "boolean",
      description: "Enable mouse focal tracking and parallax shift",
    },
  },
};

export default meta;
type Story = StoryObj<typeof AntigravityBackground>;

export const Default: Story = {
  args: {
    particleCount: 75,
    speed: 1.2,
    enableMouseInteraction: true,
  },
  render: (args: AntigravityBackgroundProps) => (
    <StyledContainer>
      <AntigravityBackground {...args} />
      <StyledCard>
        <StyledTitle>Warp Space Active</StyledTitle>
        <StyledText>
          Move your cursor around to test interactive focal inertia. The stellar
          colors dynamically synchronize with your chosen theme.
        </StyledText>
      </StyledCard>
    </StyledContainer>
  ),
};

export const HighDensityHyperspace: Story = {
  args: {
    particleCount: 150,
    speed: 2.8,
    enableMouseInteraction: true,
  },
  render: (args: AntigravityBackgroundProps) => (
    <StyledContainer>
      <AntigravityBackground {...args} />
      <StyledCard>
        <StyledTitle>Hyperspace Density</StyledTitle>
        <StyledText>150 particles with 2.8x warp velocity.</StyledText>
      </StyledCard>
    </StyledContainer>
  ),
};

export const GentleDrift: Story = {
  args: {
    particleCount: 40,
    speed: 0.4,
    enableMouseInteraction: true,
  },
  render: (args: AntigravityBackgroundProps) => (
    <StyledContainer>
      <AntigravityBackground {...args} />
      <StyledCard>
        <StyledTitle>Gentle Orbital Drift</StyledTitle>
        <StyledText>Low speed ambient background mode.</StyledText>
      </StyledCard>
    </StyledContainer>
  ),
};
