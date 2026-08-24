import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { HoloOverlay } from "./HoloOverlay";
import { HoloPattern } from "./HoloPattern";
import { HoloImageLayer } from "./HoloImageLayer";
import { HoloEmbossFrame } from "./HoloEmbossFrame";
import { GenericIdCard } from "~/components/molecules/GenericIdCard/GenericIdCard";
import { CardAvatar } from "~/components/atoms/CardAvatar/CardAvatar";
import { InstitutionBadge } from "~/components/atoms/InstitutionBadge/InstitutionBadge";

const meta: Meta<typeof HoloOverlay> = {
  title: "Atoms/HoloOverlay",
  component: HoloOverlay,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**HoloOverlay Atom System**

A complete suite of holographic optical layers embedded directly **inside** card substrates:
- \`HoloOverlay\`: rainbow refraction, specular spotlight, and light sweep glare with \`holoStrength\` multiplier.
- \`HoloPattern\`: microtexture and alpha-masked diffraction gratings.
- \`HoloImageLayer\`: 2.5D pointer-tracked parallax portraits.
- \`HoloEmbossFrame\`: tactile 3D embossed border, SVG lighting filter, metallic signatures, and foil typography.
        `,
      },
    },
  },
  argTypes: {
    holoStrength: {
      control: { type: "range", min: 0.2, max: 3, step: 0.1 },
      description: "Multiplier for holographic rainbow refraction intensity and saturation",
    },
    spotlightIntensity: {
      control: { type: "range", min: 0.2, max: 2, step: 0.1 },
      description: "Multiplier for specular spotlight reflection sheen",
    },
    showSpotlight: {
      control: "boolean",
      description: "Show interactive specular spotlight reflection",
    },
    showRefraction: {
      control: "boolean",
      description: "Show prismatic iridescent rainbow reflection",
    },
    showGlare: {
      control: "boolean",
      description: "Show entry glare swipe animation",
    },
  },
};

export default meta;
type Story = StoryObj<typeof HoloOverlay>;

export const Default: Story = {
  args: {
    holoStrength: 1.2,
    spotlightIntensity: 1,
    showSpotlight: true,
    showRefraction: true,
    showGlare: true,
  },
  render: (args) => (
    <div className="flex flex-col items-center gap-3 p-4">
      <span className="text-xs text-neutral-400 font-mono">
        HoloOverlay embedded inside a dark rounded card substrate
      </span>
      <div className="relative w-80 h-52 bg-neutral-900 border border-neutral-700 rounded-2xl overflow-hidden p-5 flex flex-col justify-between text-white shadow-2xl">
        <HoloOverlay {...args} />
        <div className="relative z-10 flex justify-between items-center text-xs font-mono">
          <span className="text-cyan-400 font-bold">INTERNAL OVERLAY</span>
          <span className="text-neutral-400">STRENGTH: {args.holoStrength}x</span>
        </div>
        <div className="relative z-10 my-auto text-center">
          <h4 className="text-base font-bold">STRICT INNER CLIPPING</h4>
          <p className="text-xs text-neutral-400 mt-1">
            Glow and sheen stay 100% inside rounded boundaries.
          </p>
        </div>
        <div className="relative z-10 text-[9px] font-mono text-neutral-500">
          ISO 7810 COMPLIANT
        </div>
      </div>
    </div>
  ),
};

export const CustomPatternFigmaTexture: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-3 p-4">
      <span className="text-xs text-neutral-400 font-mono">
        HoloOverlay with custom textureUrl, textureSize, and hard-light blend mode
      </span>
      <div className="relative w-80 h-52 bg-neutral-950 border border-neutral-700 rounded-2xl overflow-hidden p-5 flex flex-col justify-between text-white shadow-2xl">
        <HoloOverlay
          holoStrength={2}
          pattern={{
            textureUrl: "https://assets.codepen.io/605876/figma-texture.png",
            textureSize: "6cqi",
            mixBlendMode: "hard-light",
            opacity: 0.75,
          }}
        />
        <div className="relative z-10 flex justify-between items-center text-xs font-mono">
          <span className="text-amber-400 font-bold">MICROTEXTURE MESH</span>
          <span className="text-neutral-400 font-mono text-[10px]">6CQI HARD-LIGHT</span>
        </div>
        <div className="relative z-10 my-auto text-center">
          <h4 className="text-base font-black tracking-wide bg-gradient-to-r from-amber-200 via-pink-300 to-cyan-300 bg-clip-text text-transparent">
            DIFFRACTION GRATING
          </h4>
          <p className="text-xs text-neutral-400 mt-1">
            Patterned iridescent refraction filtered through security microtexture.
          </p>
        </div>
        <div className="relative z-10 text-[9px] font-mono text-neutral-500">
          TEXTURE MASKED REFRACTION ★
        </div>
      </div>
    </div>
  ),
};

export const CompoundHoloPatternUsage: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-3 p-4">
      <span className="text-xs text-neutral-400 font-mono">
        Using HoloPattern compound component
      </span>
      <div className="relative w-80 h-52 bg-neutral-900 border border-neutral-700 rounded-2xl overflow-hidden p-5 flex flex-col justify-between text-white shadow-2xl">
        <HoloPattern
          textureUrl="https://assets.codepen.io/605876/figma-texture.png"
          textureSize="5cqi"
          mixBlendMode="color-dodge"
          opacity={0.8}
        >
          <HoloOverlay holoStrength={2.2} />
        </HoloPattern>
        <div className="relative z-10 flex justify-between items-center text-xs font-mono">
          <span className="text-cyan-300 font-bold">COMPOUND PATTERN</span>
          <span className="text-neutral-400">2.2x STRENGTH</span>
        </div>
        <div className="relative z-10 my-auto text-center">
          <h4 className="text-base font-bold">COLOR-DODGE SHEEN</h4>
          <p className="text-xs text-neutral-400 mt-1">
            Compound architecture for maximum flexibility.
          </p>
        </div>
        <div className="relative z-10 text-[9px] font-mono text-neutral-500">
          APTISPACE SECURITY
        </div>
      </div>
    </div>
  ),
};

export const EmbossedCustomFrameWithParallax: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-3 p-4">
      <span className="text-xs text-neutral-400 font-mono">
        HoloEmbossFrame with tactile 3D lighting filter, signature, and Parallax Portrait
      </span>
      <div className="relative w-80 h-52 bg-gradient-to-br from-neutral-950 via-slate-900 to-neutral-900 border border-neutral-700 rounded-2xl overflow-hidden shadow-2xl">
        <HoloOverlay
          holoStrength={1.8}
          pattern={{
            textureUrl: "https://assets.codepen.io/605876/figma-texture.png",
            textureSize: "5cqi",
            mixBlendMode: "hard-light",
            opacity: 0.6,
          }}
        />

        <HoloEmbossFrame
          authorName="Jhey Tompkins"
          authorRole="Staff Design Engineer"
          copyrightText="TechTrades © 2025"
          signatureSlot={
            <svg
              viewBox="0 0 271 209"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto text-amber-200/90"
            >
              <path
                d="M40.3725 26.8984C58.6558 41.1564 141.659 43.1867 128.248 5.48254C127.911 4.53766 127.085 2.2403 125.938 2.0095C124.714 1.76297 121.929 6.39448 121.627 6.82375C100.965 36.1863 95.2641 73.5992 74.5923 102.644C63.7045 117.942 14.7891 145.678 5.55986 113.481C-17.5939 32.705 78.7483 76.0672 105.741 67.4678C119.757 63.0021 125.297 50.6825 132.831 39.1622C135.218 35.5126 137.628 24.6153 140.043 28.2467C144.771 35.3581 119.642 69.8761 115.559 78.4692C110.959 88.1482 129.228 46.7461 136.796 54.3333C146.229 63.7897 128.236 82.7359 153.367 61.6804C157.634 58.1059 166.582 46.4029 161.033 46.8455C153.977 47.4085 141.565 67.0198 151.685 70.0327C161.531 72.9635 176.039 38.7196 174.012 48.7901C173.009 53.769 168.343 67.3695 175.978 68.9069C186.537 71.0328 191.574 35.8659 197.537 44.8359C240.356 109.24 81.7126 283.324 50.2184 167.261C25.2159 75.1229 240.563 89.2082 268.88 137.08"
                stroke="currentColor"
                strokeWidth="4"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        >
          <HoloImageLayer
            src="https://assets.codepen.io/605876/headshot--square-transparent.png"
            alt="Portrait"
            parallax={true}
            parallaxAmount="8%"
          />
        </HoloEmbossFrame>
      </div>
    </div>
  ),
};

export const InsideGenericIdCardWithPattern: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-3 p-4">
      <span className="text-xs text-neutral-400 font-mono">
        GenericIdCard with showHoloOverlay={true}, holoStrength={1.8} and custom pattern
      </span>
      <div className="w-full max-w-[430px]">
        <GenericIdCard
          variant="glass"
          size="md"
          face="recto"
          showHoloOverlay={true}
          holoStrength={1.8}
          holoPattern={{
            textureUrl: "https://assets.codepen.io/605876/figma-texture.png",
            textureSize: "5cqi",
            mixBlendMode: "hard-light",
            opacity: 0.7,
          }}
          showChipSlot={true}
          chipType="security-chip"
          chipFinish="gold"
        >
          <div className="p-3.5 flex flex-col justify-between h-full relative z-10">
            <div className="flex items-center justify-between">
              <InstitutionBadge institutionName="APTISPACE SECURITY" />
              <span className="text-[9px] font-mono text-neutral-400">ID-1</span>
            </div>
            <div className="flex items-center gap-3 my-auto ml-[22%]">
              <CardAvatar size="md" hasFramingGuides={true} />
              <div>
                <div className="text-xs font-bold text-neutral-900 dark:text-white">
                  Jean Dupont
                </div>
                <div className="text-[10px] text-neutral-500 font-mono">
                  SEC-2026-9941
                </div>
              </div>
            </div>
            <div className="flex justify-between items-end text-[8px] font-mono text-neutral-400">
              <span>EXP: 08/2027</span>
              <span>HOLO PATTERN & STRENGTH 1.8x</span>
            </div>
          </div>
        </GenericIdCard>
      </div>
    </div>
  ),
};
