import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardMaterial, type CardMaterialProps } from "./CardMaterial";
import { Id1Ratio } from "~/components/atoms/Id1Ratio/Id1Ratio";

const meta: Meta<typeof CardMaterial> = {
  title: "Atoms/CardMaterial",
  component: CardMaterial,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Generic Card Material Substrate Component**

Encapsulates visual substrate aesthetics, borders, backdrop blur, specular lighting CSS coordinates, and finishes conforming to standard card materials:
- **blank**: Standard opaque PVC / ISO ID-1 card substrate.
- **chip-slot**: Clean substrate prepared for EMV microchip cavity milling.
- **blueprint**: Engineering blueprint with cyber cyan dashed borders and technical dark background.
- **embossed**: Tactile gradient surface with inset bevel highlights.
- **matte**: Non-reflective subtle matte texture.
- **glossy**: Polycarbonate substrate with lustrous specular gradient depth.
- **glass**: Glassmorphism translucent backdrop blur with frosted highlights.
- **transparent**: Ultra-clear acrylic substrate with translucent borders.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "blank",
        "chip-slot",
        "blueprint",
        "embossed",
        "matte",
        "glossy",
        "glass",
        "transparent",
      ],
      description: "Card material finish preset",
    },
    interactivePointer: {
      control: "boolean",
      description: "Enable dynamic interactive lighting and pointer tracking",
    },
    rounded: {
      control: "boolean",
      description: "Apply standard rounded corners",
    },
  },
};

export default meta;
type Story = StoryObj<typeof CardMaterial>;

const CardWrapper: React.FC<CardMaterialProps> = (args) => {
  const isRounded = args.rounded !== false;
  return (
    <Id1Ratio
      size="md"
      orientation="landscape"
      rounded={isRounded}
      roundedClassName={args.roundedClassName}
    >
      <CardMaterial
        rounded={isRounded}
        roundedClassName={args.roundedClassName || "rounded-[3.7%] sm:rounded-[14px] md:rounded-[16px]"}
        {...args}
        className="w-full h-full p-4 flex flex-col justify-between"
      >
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono font-bold tracking-wider uppercase opacity-80">
          AptiSpace Substrate
        </span>
        <span className="text-[10px] font-mono opacity-60 uppercase">
          {args.variant || "blank"}
        </span>
      </div>
      <div className="text-center font-mono text-xs opacity-60">
        Material Finish Demonstration
      </div>
      <div className="flex items-center justify-between text-[9px] font-mono opacity-50">
        <span>ISO/IEC 7810</span>
        <span>ID-1 Standard</span>
      </div>
    </CardMaterial>
  </Id1Ratio>
);
};

export const Blank: Story = {
  render: (args) => <CardWrapper {...args} />,
  args: {
    variant: "blank",
    interactivePointer: true,
  },
};

export const Blueprint: Story = {
  render: (args) => <CardWrapper {...args} />,
  args: {
    variant: "blueprint",
    interactivePointer: true,
  },
};

export const Embossed: Story = {
  render: (args) => <CardWrapper {...args} />,
  args: {
    variant: "embossed",
    interactivePointer: true,
  },
};

export const Matte: Story = {
  render: (args) => <CardWrapper {...args} />,
  args: {
    variant: "matte",
    interactivePointer: true,
  },
};

export const Glossy: Story = {
  render: (args) => <CardWrapper {...args} />,
  args: {
    variant: "glossy",
    interactivePointer: true,
  },
};

export const Glass: Story = {
  render: (args) => (
    <div className="p-8 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
      <CardWrapper {...args} />
    </div>
  ),
  args: {
    variant: "glass",
    interactivePointer: true,
  },
};

export const Transparent: Story = {
  render: (args) => (
    <div className="p-10 bg-gradient-to-tr from-slate-950 via-indigo-950 to-slate-900 rounded-3xl flex items-center justify-center">
      <CardWrapper {...args} />
    </div>
  ),
  args: {
    variant: "transparent",
    interactivePointer: true,
  },
};
