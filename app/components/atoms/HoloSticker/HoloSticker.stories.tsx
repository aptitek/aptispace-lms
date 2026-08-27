import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { HoloSticker, type HoloStickerProps } from "./HoloSticker";

const StyledDefaultStickerFrame = styled("div", {
  base: {
    width: "130px",
    height: "130px",
  },
});

const StyledSealFrame = styled("div", {
  base: {
    width: "90px",
    height: "90px",
  },
});

const StyledFlatStickerFrame = styled("div", {
  base: {
    width: "160px",
    height: "100px",
  },
});

const StyledBadgeContent = styled("div", {
  base: {
    width: "full",
    height: "full",
    borderRadius: "2xl",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    bg: "accent.default",
    color: "accent.fg",
  },
});

const StyledSealContent = styled("div", {
  base: {
    width: "full",
    height: "full",
    borderRadius: "full",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    bg: "status.warning.fg",
    color: "status.warning.bg",
  },
});

const StyledText = styled("span", {
  base: {
    fontSize: "xs",
    fontFamily: "var(--font-mono)",
    fontWeight: "bold",
    letterSpacing: "widest",
    textTransform: "uppercase",
  },
});

const StyledSealText = styled("span", {
  base: {
    fontSize: "3xs",
    fontFamily: "var(--font-mono)",
    fontWeight: "bold",
    letterSpacing: "widest",
    textTransform: "uppercase",
  },
});

const meta: Meta<typeof HoloSticker> = {
  title: "Atoms/HoloSticker",
  component: HoloSticker,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**HoloSticker Atom Component**

Diffraction grating simulation utilizing WebGL and CSS hardware acceleration:
- **Refraction**: Dynamic prismatic refraction following cursor
- **Spotlight**: Specular highlight tracking pointer
- **Glare**: Micro-frosted glare reflection on hover
- **Tilt**: 3D perspective tilt reacting to cursor coordinates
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
  render: (args: HoloStickerProps) => (
    <StyledDefaultStickerFrame>
      <HoloSticker {...args} aria-label="Holographic sticker demo">
        <StyledBadgeContent>
          <StyledText>HOLO</StyledText>
        </StyledBadgeContent>
      </HoloSticker>
    </StyledDefaultStickerFrame>
  ),
};

export const SecuritySeal: Story = {
  args: {
    refractionStrength: 1.5,
    spotlightIntensity: 1.2,
    tilt: true,
    showRefraction: true,
    showSpotlight: true,
    showGlare: true,
  },
  render: (args: HoloStickerProps) => (
    <StyledSealFrame>
      <HoloSticker
        {...args}
        roundedClassName="rounded-full"
        aria-label="Security seal"
      >
        <StyledSealContent>
          <StyledSealText>OVD</StyledSealText>
        </StyledSealContent>
      </HoloSticker>
    </StyledSealFrame>
  ),
};

export const FlatNoTilt: Story = {
  args: {
    tilt: false,
    showRefraction: true,
    showSpotlight: true,
    showGlare: true,
  },
  render: (args: HoloStickerProps) => (
    <StyledFlatStickerFrame>
      <HoloSticker {...args} aria-label="Flat holographic sticker">
        <StyledBadgeContent>
          <StyledText>FLAT HOLO</StyledText>
        </StyledBadgeContent>
      </HoloSticker>
    </StyledFlatStickerFrame>
  ),
};
