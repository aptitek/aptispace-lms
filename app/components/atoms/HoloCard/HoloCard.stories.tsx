import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { HoloCard } from "./HoloCard";
import { FlipCard } from "~/components/atoms/FlipCard/FlipCard";
import { GenericIdCard } from "~/components/molecules/GenericIdCard/GenericIdCard";
import { CardAvatar } from "~/components/atoms/CardAvatar/CardAvatar";
import { InstitutionBadge } from "~/components/atoms/InstitutionBadge/InstitutionBadge";
import { IcaoMrzZone } from "~/components/atoms/IcaoMrzZone/IcaoMrzZone";
import { GuillocheBackground } from "~/components/molecules/GuillocheBackground/GuillocheBackground";

const meta: Meta<typeof HoloCard> = {
  title: "Atoms/HoloCard",
  component: HoloCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**HoloCard & HoloOverlay System (with Strength & Pattern Support)**

High-performance holographic optical sheen system. Supports custom refraction strength multiplier (\`holoStrength\`), diffraction textures and alpha masks (\`pattern\`), with zero overflow outside card boundaries.
        `,
      },
    },
  },
  argTypes: {
    holoStrength: {
      control: { type: "range", min: 0.2, max: 3, step: 0.1 },
      description: "Multiplier for holographic refraction strength and saturation",
    },
    spotlightIntensity: {
      control: { type: "range", min: 0.2, max: 2, step: 0.1 },
      description: "Multiplier for specular spotlight reflection intensity",
    },
    showSpotlight: {
      control: "boolean",
      description: "Show interactive specular spotlight sheen on hover/pointer move",
    },
    showRefraction: {
      control: "boolean",
      description: "Show prismatic iridescent rainbow reflection",
    },
    showGlare: {
      control: "boolean",
      description: "Show entry glare swipe animation",
    },
    tilt: {
      control: "boolean",
      description: "Enable interactive 3D perspective tilt",
    },
  },
};

export default meta;
type Story = StoryObj<typeof HoloCard>;

export const Default: Story = {
  args: {
    holoStrength: 1.5,
    spotlightIntensity: 1,
    showSpotlight: true,
    showRefraction: true,
    showGlare: true,
    tilt: true,
  },
  render: (args) => (
    <div className="flex flex-col items-center gap-3 p-4">
      <span className="text-xs text-neutral-400 font-mono">
        Move pointer over the card to see 3D perspective tilt & cursor-following sheen
      </span>
      <div className="w-80 h-52">
        <HoloCard {...args}>
          <div className="w-full h-full bg-gradient-to-br from-neutral-900 via-neutral-800 to-slate-900 border border-neutral-700/80 rounded-2xl p-5 text-white flex flex-col justify-between shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                Aptispace Security
              </span>
              <span className="text-[9px] font-mono text-neutral-400">ID-1 HOLO</span>
            </div>
            <div className="my-auto">
              <h4 className="text-base font-black tracking-wide bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                HOLOGRAPHIC BADGE
              </h4>
              <p className="text-xs text-neutral-400 mt-1">
                Pointer-tracked specular spotlight & prismatic diffraction.
              </p>
            </div>
            <div className="flex justify-between items-end text-[9px] font-mono text-neutral-500">
              <span>SEC-2026-9941</span>
              <span>STRENGTH: {args.holoStrength}x</span>
            </div>
          </div>
        </HoloCard>
      </div>
    </div>
  ),
};

export const WithCustomDiffractionPattern: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-3 p-4">
      <span className="text-xs text-neutral-400 font-mono">
        HoloCard with custom pattern (6cqi texture, hard-light, 2x holoStrength)
      </span>
      <div className="w-80 h-52">
        <HoloCard
          holoStrength={2}
          spotlightIntensity={1.2}
          pattern={{
            textureUrl: "https://assets.codepen.io/605876/figma-texture.png",
            textureSize: "6cqi",
            mixBlendMode: "hard-light",
            opacity: 0.7,
          }}
        >
          <div className="w-full h-full bg-gradient-to-br from-neutral-950 via-slate-900 to-neutral-900 border border-neutral-700 rounded-2xl p-5 text-white flex flex-col justify-between shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold">
                SECURITY PATTERN
              </span>
              <span className="text-[9px] font-mono text-neutral-400">2.0x HOLO</span>
            </div>
            <div className="my-auto">
              <h4 className="text-base font-black tracking-wide bg-gradient-to-r from-amber-100 via-rose-200 to-cyan-200 bg-clip-text text-transparent">
                DIFFRACTION MESH
              </h4>
              <p className="text-xs text-neutral-400 mt-1">
                High-strength prismatic refraction masked through repetitive microtexture.
              </p>
            </div>
            <div className="flex justify-between items-end text-[9px] font-mono text-neutral-500">
              <span>SEC-2026-PAT</span>
              <span>VERIFIED ★</span>
            </div>
          </div>
        </HoloCard>
      </div>
    </div>
  ),
};

export const HolographicStudentIdCard: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-3 p-4">
      <span className="text-xs text-neutral-400 font-mono">
        Interactive ID-1 Student Card with Holographic Sheen strictly inside the rounded substrate
      </span>
      <div className="w-full max-w-[430px]">
        <GenericIdCard
          variant="glass"
          size="md"
          face="recto"
          showHoloOverlay={true}
          holoStrength={1.5}
          showChipSlot={true}
          chipType="security-chip"
          chipFinish="gold"
        >
          <GuillocheBackground variant="blue-gold" opacityClassName="opacity-25" />
          <div className="p-3.5 flex flex-col justify-between h-full relative z-10">
            <div className="flex items-center justify-between">
              <InstitutionBadge institutionName="APTISPACE INSTITUTE OF TECH" />
              <span className="text-[9px] font-mono font-bold text-neutral-400">
                2026-2027
              </span>
            </div>
            <div className="flex items-center gap-3 my-auto ml-[22%]">
              <CardAvatar size="md" hasFramingGuides={true} />
              <div>
                <div className="text-xs font-bold text-neutral-900 dark:text-white">
                  Jean Dupont
                </div>
                <div className="text-[10px] text-neutral-500 font-mono">
                  STU-2026-8942
                </div>
                <div className="text-[9px] text-cyan-600 dark:text-cyan-400 font-semibold">
                  Master Computer Science
                </div>
              </div>
            </div>
            <div className="flex justify-between items-end text-[8px] font-mono text-neutral-400">
              <span>EXP: 08/2027</span>
              <span>ISO 7810 ID-1 • HOLO 1.5x</span>
            </div>
          </div>
        </GenericIdCard>
      </div>
    </div>
  ),
};

export const HolographicFlipCardIntegrated: Story = {
  render: () => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
      <div className="flex flex-col items-center gap-6 p-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsFlipped((prev) => !prev)}
            className="px-4 py-2 text-xs font-mono font-semibold uppercase tracking-wider bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors cursor-pointer shadow-md active:scale-95"
          >
            {isFlipped ? "Show Front (Recto)" : "Show Back (Verso)"}
          </button>
          <span className="text-xs text-neutral-500 font-mono">
            Face: {isFlipped ? "Verso" : "Recto"} (or click the card directly)
          </span>
        </div>

        <FlipCard
          isFlipped={isFlipped}
          onFlip={setIsFlipped}
          trigger="click"
          direction="horizontal"
          className="w-full max-w-[430px]"
          front={
            <GenericIdCard
              variant="glass"
              size="md"
              face="recto"
              showHoloOverlay={true}
              holoStrength={1.5}
              showChipSlot={true}
              chipType="security-chip"
              chipFinish="gold"
            >
              <GuillocheBackground variant="blue-gold" opacityClassName="opacity-25" />
              <div className="p-3.5 flex flex-col justify-between h-full relative z-10">
                <div className="flex items-center justify-between">
                  <InstitutionBadge institutionName="APTISPACE INSTITUTE OF TECH" />
                  <span className="text-[9px] font-mono font-bold text-neutral-400">
                    2026-2027
                  </span>
                </div>
                <div className="flex items-center gap-3 my-auto ml-[22%]">
                  <CardAvatar size="md" hasFramingGuides={true} />
                  <div>
                    <div className="text-xs font-bold text-neutral-900 dark:text-white">
                      Jean Dupont
                    </div>
                    <div className="text-[10px] text-neutral-500 font-mono">
                      STU-2026-8942
                    </div>
                    <div className="text-[9px] text-cyan-600 dark:text-cyan-400 font-semibold">
                      Master Computer Science
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-end text-[8px] font-mono text-neutral-400">
                  <span>EXP: 08/2027</span>
                  <span>ISO 7810 ID-1 • HOLO</span>
                </div>
              </div>
            </GenericIdCard>
          }
          back={
            <GenericIdCard
              variant="matte"
              size="md"
              face="verso"
              showHoloOverlay={true}
              holoStrength={1.2}
              showNfcCircuit={true}
              nfcVariant="copper"
              nfcTurns={4}
              showMrzSlot={true}
              mrzSlot={
                <IcaoMrzZone
                  lines={[
                    "I<FRA8942000000<<<<<<<<<<<<<<<",
                    "0101018M2708315FRA<<<<<<<<<<<8",
                    "DUPONT<<JEAN<<<<<<<<<<<<<<<<<<",
                  ]}
                />
              }
            >
              <GuillocheBackground variant="emerald" opacityClassName="opacity-20" />
              <div className="p-3.5 flex flex-col justify-between h-full relative z-10">
                <div className="flex justify-between items-start">
                  <span className="text-[8px] font-mono text-neutral-400">
                    CAMPUS SECURITY: +33 1 40 00 00 00
                  </span>
                  <span className="text-[8px] font-mono uppercase text-cyan-500 font-semibold">
                    OFFICIAL TD1 MRZ
                  </span>
                </div>
                <div className="my-auto text-center px-4">
                  <p className="text-[7.5px] text-neutral-500 dark:text-neutral-400 leading-tight">
                    This card is strictly personal and remains the property of Aptispace Institute.
                  </p>
                </div>
              </div>
            </GenericIdCard>
          }
        />
      </div>
    );
  },
};
