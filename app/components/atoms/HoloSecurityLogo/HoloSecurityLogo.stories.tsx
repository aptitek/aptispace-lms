import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { HoloSecurityLogo } from "./HoloSecurityLogo";

const meta: Meta<typeof HoloSecurityLogo> = {
  title: "Atoms/HoloSecurityLogo",
  component: HoloSecurityLogo,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Holographic Security Seal & Optically Variable Device (OVD) Atom**

An authentic diffraction grating security seal used on government, enterprise, and academic credentials.
Features:
- Kinetic micro-text outer boundary ring
- Dynamic multi-spectral rainbow refraction sheen
- 3D tactile beveled relief edge
- Variant presets: Academic Crest, Geometric Security Seal, Shield of Trust, Coordinate Globe, and Kinegram Facets
- Finishes: Hologram Rainbow, Gold Foil, Silver Foil, Prismatic Neon
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
      description: "Size preset",
    },
    variant: {
      control: "select",
      options: ["crest", "seal", "shield", "globe", "kinegram", "custom"],
      description: "Central emblem style",
    },
    finish: {
      control: "select",
      options: ["hologram-rainbow", "gold-foil", "silver-foil", "prismatic"],
      description: "Metallic / optical foil finish",
    },
    shape: {
      control: "select",
      options: ["circle", "rounded-rect", "octagon"],
      description: "Badge shape",
    },
    ringText: {
      control: "text",
      description: "Circular micro-printed authentication text",
    },
    showMicrotextRing: {
      control: "boolean",
      description: "Toggle circular microtext ring",
    },
    showRefraction: {
      control: "boolean",
      description: "Toggle rainbow holographic refraction layer",
    },
    showSpotlight: {
      control: "boolean",
      description: "Toggle specular spotlight sheen",
    },
    showDiffractionRays: {
      control: "boolean",
      description: "Toggle radial diffraction spokes and circles",
    },
  },
};

export default meta;
type Story = StoryObj<typeof HoloSecurityLogo>;

export const DefaultAcademicCrest: Story = {
  args: {
    size: "lg",
    variant: "crest",
    finish: "hologram-rainbow",
    shape: "circle",
    ringText: "★ APTISPACE SECURE ID ★ OFFICIAL CREDENTIAL ★ AUTHENTIC ★",
  },
};

export const GoldFoilSecuritySeal: Story = {
  args: {
    size: "lg",
    variant: "seal",
    finish: "gold-foil",
    shape: "circle",
    ringText: "★ OFFICIAL VERIFICATION SEAL ★ ISO 7810 COMPLIANT ★",
  },
};

export const SilverFoilTrustShield: Story = {
  args: {
    size: "lg",
    variant: "shield",
    finish: "silver-foil",
    shape: "rounded-rect",
    ringText: "★ ENCRYPTED IDENTITY ★ BIOMETRIC VERIFIED ★",
  },
};

export const CoordinateGlobeOctagon: Story = {
  args: {
    size: "lg",
    variant: "globe",
    finish: "hologram-rainbow",
    shape: "octagon",
    ringText: "★ INTERNATIONAL STUDENT IDENTITY ★ GLOBAL ACCREDITATION ★",
  },
};

export const PrismaticKinegramPatch: Story = {
  args: {
    size: "lg",
    variant: "kinegram",
    finish: "prismatic",
    shape: "circle",
    ringText: "★ OPTICALLY VARIABLE DEVICE ★ TAMPER EVIDENT ★",
  },
};

export const AllSizesGallery: Story = {
  render: () => (
    <div className="flex items-center gap-4 p-6 bg-slate-950 rounded-2xl">
      <HoloSecurityLogo size="xs" variant="crest" />
      <HoloSecurityLogo size="sm" variant="seal" />
      <HoloSecurityLogo size="md" variant="shield" />
      <HoloSecurityLogo size="lg" variant="globe" />
      <HoloSecurityLogo size="xl" variant="kinegram" />
    </div>
  ),
};
