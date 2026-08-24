import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FlipCard } from "./FlipCard";
import { GenericIdCard } from "~/components/molecules/GenericIdCard/GenericIdCard";
import { CardAvatar } from "~/components/atoms/CardAvatar/CardAvatar";
import { InstitutionBadge } from "~/components/atoms/InstitutionBadge/InstitutionBadge";
import { IcaoMrzZone } from "~/components/atoms/IcaoMrzZone/IcaoMrzZone";
import { GuillocheBackground } from "~/components/molecules/GuillocheBackground/GuillocheBackground";

const meta: Meta<typeof FlipCard> = {
  title: "Atoms/FlipCard",
  component: FlipCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Modern React 19 Native 3D FlipCard Component**

A lightweight, zero-dependency 3D card flipping component built with hardware-accelerated CSS transforms and full accessibility (ARIA roles, keyboard Enter/Space support, reduced motion support).
        `,
      },
    },
  },
  argTypes: {
    direction: {
      control: "radio",
      options: ["horizontal", "vertical"],
      description: "Direction of the 3D flip animation",
    },
    trigger: {
      control: "radio",
      options: ["click", "controlled"],
      description: "Flip trigger mode (click anywhere or controlled by prop)",
    },
    isFlipped: {
      control: "boolean",
      description: "Controlled flip state",
    },
  },
};

export default meta;
type Story = StoryObj<typeof FlipCard>;

export const DefaultHorizontal: Story = {
  args: {
    direction: "horizontal",
    trigger: "click",
  },
  render: (args) => (
    <div className="flex flex-col items-center gap-2 p-4">
      <span className="text-xs text-neutral-400 font-mono">
        Click card or press Enter/Space to flip horizontally
      </span>
      <FlipCard
        {...args}
        front={
          <div className="w-80 h-48 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-6 text-white flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest opacity-80">
                Card Face: Recto
              </span>
              <h3 className="text-lg font-bold mt-1">Interactive 3D Flip Card</h3>
            </div>
            <p className="text-xs opacity-90">
              Click anywhere to flip this card.
            </p>
          </div>
        }
        back={
          <div className="w-80 h-48 bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-2xl shadow-xl p-6 text-white flex flex-col justify-between border border-neutral-700">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                Card Face: Verso
              </span>
              <h3 className="text-lg font-bold mt-1">Back Side Revealed</h3>
            </div>
            <p className="text-xs text-neutral-300">
              Powered by React 19 native CSS 3D transforms without external dependencies.
            </p>
          </div>
        }
      />
    </div>
  ),
};

export const VerticalFlip: Story = {
  args: {
    direction: "vertical",
    trigger: "click",
  },
  render: (args) => (
    <div className="flex flex-col items-center gap-2 p-4">
      <span className="text-xs text-neutral-400 font-mono">
        Click card or press Enter/Space to flip vertically
      </span>
      <FlipCard
        {...args}
        front={
          <div className="w-80 h-48 bg-emerald-600 rounded-2xl shadow-xl p-6 text-white flex flex-col justify-between">
            <span className="text-xs font-mono uppercase">Vertical Flip (Recto)</span>
            <p className="text-sm font-semibold">Click to flip vertically along X-axis</p>
            <span className="text-[10px] opacity-80">Front Face</span>
          </div>
        }
        back={
          <div className="w-80 h-48 bg-teal-800 rounded-2xl shadow-xl p-6 text-white flex flex-col justify-between">
            <span className="text-xs font-mono uppercase">Vertical Flip (Verso)</span>
            <p className="text-sm font-semibold">Back side flipped along X-axis</p>
            <span className="text-[10px] opacity-80">Back Face</span>
          </div>
        }
      />
    </div>
  ),
};

export const InteractiveStudentIdCard: Story = {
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
              variant="matte"
              size="md"
              face="recto"
              showChipSlot={true}
              chipType="security-chip"
              chipFinish="gold"
            >
              <GuillocheBackground variant="blue-gold" opacityClassName="opacity-20" />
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
                  <span>ISO 7810 ID-1</span>
                </div>
              </div>
            </GenericIdCard>
          }
          back={
            <GenericIdCard
              variant="matte"
              size="md"
              face="verso"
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
