import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { card } from "styled-system/recipes";
import { Card } from "./Card";

const meta: Meta<typeof Card> = {
  title: "Atoms/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Card Atom Component**

Unified card substrate combining materials, ratios, 3D flip, and interactive refraction:
- **Variants**: \`solid\`, \`glass\`, \`holo\`, \`paper\`
- **Colors & Tones**: \`primary\`, \`secondary\`, \`success\`, \`info\`, \`warning\`, \`error\`, \`debug\`, \`gray\`, \`yellow\`, \`orange\`, \`red\`, \`magenta\`, \`pink\`, \`violet\`, \`blue\`, \`cyan\`, \`green\`
- **Ratios**: \`id-1\` (ISO 7810), \`tcg\` (Trading Card Game), \`video\` (16:9), \`square\`, \`none\`
- **Flip**: 3D hardware-accelerated flip with \`front\` / \`back\` children, keyboard accessible
- **Interactive**: Spotlight refraction following pointer for premium feel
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
  name: "Solid ID-1 Ratio",
  args: {
    ratio: "id-1",
    rounded: "xl",
    interactive: true,
    refraction: true,
    className: "w-full max-w-[430px]",
  },
  render: (args) => (
    <Card {...args}>
      <div className="p-4 flex flex-col justify-between h-full">
        <div className="flex justify-between items-start">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-[var(--solarized-cyan)]">
            AptiSpace ID
          </span>
          <span className="text-[10px] font-mono text-[var(--solarized-base01)]">
            ISO 7810 ID-1
          </span>
        </div>
        <div className="text-center">
          <span className="text-sm font-bold text-[var(--solarized-text)]">
            Solid Material Finish
          </span>
        </div>
        <div className="text-[9px] font-mono text-[var(--solarized-base01)] text-right">
          2026-2027
        </div>
      </div>
    </Card>
  ),
};

export const PaperTcg: Story = {
  name: "Paper TCG Ratio",
  args: {
    material: "paper",
    ratio: "tcg",
    rounded: "lg",
    interactive: true,
    className: "w-full max-w-[250px]",
  },
  render: (args) => (
    <Card {...args}>
      <div className="p-3 flex flex-col justify-between h-full">
        <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-[var(--solarized-cyan)]">
          Paper TCG
        </span>
        <div className="text-center">
          <span className="text-xs text-[var(--solarized-text)] opacity-70">
            Trading Card Game ratio
          </span>
        </div>
        <span className="text-[8px] font-mono text-[var(--solarized-base01)] opacity-50 text-right">
          63mm × 88mm
        </span>
      </div>
    </Card>
  ),
};

export const FlipCard: Story = {
  name: "3D Flip Card",
  args: {
    flip: true,
    flipDirection: "horizontal",
    flipTrigger: "click",
    ratio: "id-1",
    material: "solid",
    rounded: "xl",
    className: "w-full max-w-[430px]",
  },
  render: (args) => (
    <div className="flex flex-col items-center gap-2">
      <span className="text-xs font-mono text-[var(--solarized-base01)]">
        Click to flip
      </span>
      <Card
        {...args}
        front={
          <div className="p-4 flex flex-col justify-between h-full bg-[var(--md-sys-color-surface-container)]">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-[var(--solarized-cyan)]">
              RECTO
            </span>
            <span className="text-sm font-bold text-[var(--solarized-text)] text-center">
              Front Face — Click to Flip
            </span>
            <span className="text-[9px] font-mono text-[var(--solarized-base01)] text-right">
              ID-1
            </span>
          </div>
        }
        back={
          <div className="p-4 flex flex-col justify-between h-full bg-[var(--md-sys-color-surface-container-high)]">
            <span className="text-xs font-mono font-bold tracking-widest uppercase text-[var(--solarized-magenta)]">
              VERSO
            </span>
            <span className="text-sm font-bold text-[var(--solarized-text)] text-center">
              Back Face — MRZ Zone
            </span>
            <span className="text-[9px] font-mono text-[var(--solarized-base01)] text-right">
              ICAO TD1
            </span>
          </div>
        }
      />
    </div>
  ),
};

export const MaterialGallery: Story = {
  name: "Material Finish Gallery",
  render: () => {
    const materials = ["solid", "glass", "holo", "paper"] as const;
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4">
        {materials.map((m) => (
          <Card
            key={m}
            material={m}
            ratio="none"
            rounded="lg"
            interactive
            className="w-40 h-24"
          >
            <div className="p-3 flex items-center justify-center h-full">
              <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-[var(--solarized-text)]">
                {m}
              </span>
            </div>
          </Card>
        ))}
      </div>
    );
  },
};

export const GlassOnGradient: Story = {
  name: "Glass on Gradient Background",
  render: () => (
    <div className="p-10 bg-gradient-to-tr from-[var(--solarized-violet)] via-[var(--solarized-blue)] to-[var(--solarized-cyan)] rounded-3xl flex items-center justify-center">
      <Card
        material="glass"
        ratio="id-1"
        rounded="xl"
        refraction
        interactive
        className="w-full max-w-[430px]"
      >
        <div className="p-4 flex flex-col justify-between h-full">
          <span className="text-xs font-mono font-bold tracking-widest uppercase text-[var(--solarized-base3)]">
            Glass Substrate
          </span>
          <span className="text-sm text-[var(--solarized-base3)] text-center opacity-80">
            Glassmorphism translucent card
          </span>
          <span className="text-[9px] font-mono text-[var(--solarized-base3)] opacity-50 text-right">
            Backdrop Blur
          </span>
        </div>
      </Card>
    </div>
  ),
};
