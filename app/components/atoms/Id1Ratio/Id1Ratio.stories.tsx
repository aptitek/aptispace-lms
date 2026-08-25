import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  Id1Ratio,
  ISO_7810_ID1_WIDTH_MM,
  ISO_7810_ID1_HEIGHT_MM,
  ISO_7810_ID1_RADIUS_MM,
  ISO_7810_ID1_THICKNESS_MM,
} from "./Id1Ratio";

const meta: Meta<typeof Id1Ratio> = {
  title: "Atoms/Id1Ratio",
  component: Id1Ratio,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**ISO/IEC 7810 ID-1 Standard Ratio Container Atom**

Enforces physical dimension ratios and nominal geometry for ID-1 cards:
- **Dimensions:** ${ISO_7810_ID1_WIDTH_MM} mm × ${ISO_7810_ID1_HEIGHT_MM} mm (3.370 in × 2.125 in)
- **Aspect Ratio:** 85.60 : 53.98 (≈ 1.5858)
- **Corner Radius:** ${ISO_7810_ID1_RADIUS_MM} mm (1/8 in nominal)
- **Thickness:** ${ISO_7810_ID1_THICKNESS_MM} mm
        `,
      },
    },
  },
  argTypes: {
    orientation: {
      control: "radio",
      options: ["landscape", "portrait"],
      description: "ISO/IEC 7810 card orientation",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "full", "physical"],
      description: "Display sizing preset or 1:1 millimetre scale",
    },
    rounded: {
      control: "boolean",
      description: "Apply ISO 7810 nominal 3.18mm corner rounding",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Id1Ratio>;

export const DefaultLandscape: Story = {
  args: {
    orientation: "landscape",
    size: "md",
    rounded: true,
  },
  render: (args) => (
    <Id1Ratio {...args}>
      <div className="w-full h-full rounded-[inherit] bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-indigo-400 dark:border-indigo-500 flex flex-col items-center justify-center p-4 text-center">
        <span className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300">
          ISO/IEC 7810 ID-1
        </span>
        <span className="text-[11px] font-mono text-neutral-600 dark:text-neutral-400 mt-1">
          {ISO_7810_ID1_WIDTH_MM} mm × {ISO_7810_ID1_HEIGHT_MM} mm (1.586 : 1)
        </span>
        <span className="text-[10px] text-neutral-500 dark:text-neutral-500 mt-0.5">
          Nominal Radius: {ISO_7810_ID1_RADIUS_MM} mm
        </span>
      </div>
    </Id1Ratio>
  ),
};

export const PortraitOrientation: Story = {
  args: {
    orientation: "portrait",
    size: "md",
    rounded: true,
  },
  render: (args) => (
    <Id1Ratio {...args}>
      <div className="w-full h-full rounded-[inherit] bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-emerald-500 flex flex-col items-center justify-center p-4 text-center">
        <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300">
          ID-1 Portrait
        </span>
        <span className="text-[11px] font-mono text-neutral-600 dark:text-neutral-400 mt-1">
          {ISO_7810_ID1_HEIGHT_MM} mm × {ISO_7810_ID1_WIDTH_MM} mm
        </span>
        <span className="text-[10px] text-neutral-500 dark:text-neutral-500 mt-0.5">
          Ratio 0.631 : 1
        </span>
      </div>
    </Id1Ratio>
  ),
};

export const PhysicalScale1To1: Story = {
  args: {
    orientation: "landscape",
    size: "physical",
    rounded: true,
  },
  render: (args) => (
    <div className="flex flex-col gap-2">
      <span className="text-xs text-neutral-500">
        Actual physical dimensions on calibrated screens (85.60 mm × 53.98 mm):
      </span>
      <Id1Ratio {...args}>
        <div className="w-full h-full rounded-[inherit] bg-white dark:bg-neutral-900 border border-neutral-400 shadow-sm flex flex-col items-center justify-center p-2 text-center">
          <span className="text-[10px] font-bold tracking-tight">1:1 Physical Millimetre Scale</span>
          <span className="text-[8px] font-mono text-neutral-500">85.60 mm × 53.98 mm</span>
        </div>
      </Id1Ratio>
    </div>
  ),
};

export const SquareCornersUnrounded: Story = {
  args: {
    orientation: "landscape",
    size: "md",
    rounded: false,
  },
  render: (args) => (
    <Id1Ratio {...args}>
      <div className="w-full h-full rounded-[inherit] bg-amber-50 dark:bg-amber-950/40 border-2 border-dashed border-amber-500 flex flex-col items-center justify-center p-4 text-center">
        <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
          Unrounded Substrate
        </span>
        <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 mt-1">
          Raw uncut ID-1 ratio card
        </span>
      </div>
    </Id1Ratio>
  ),
};
