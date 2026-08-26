import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./Avatar";

const meta: Meta<typeof Avatar> = {
  title: "Molecules/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Avatar Molecule Component**

Multi-shape avatar with editable image management:
- **Shapes**: \`circle\`, \`square\`, \`rounded\`, \`squircle\`, \`hexagon\`, \`clover\`, \`burst\`, \`diamond\`, \`pentagon\`, \`pill\`, \`id-photo\`
- **Sizes**: \`xs\`, \`sm\`, \`md\`, \`lg\`, \`xl\`, \`cnie\`
- **Editable**: URL input, file browse, clipboard paste, and reset — opt-in via \`editable\` prop
- **Ghost**: Semi-transparent security portrait overlay
- **Framing Guides**: Crosshair alignment guides for ID-photo composition
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    shape: {
      control: "select",
      options: [
        "circle",
        "square",
        "rounded",
        "squircle",
        "hexagon",
        "clover",
        "burst",
        "diamond",
        "pentagon",
        "pill",
        "id-photo",
      ],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl", "cnie"],
    },
    isGhost: { control: "boolean" },
    hasFramingGuides: { control: "boolean" },
    editable: { control: "boolean" },
    src: { control: "text" },
    alt: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

const samplePhoto =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop";

export const DefaultPlaceholder: Story = {
  args: {
    size: "lg",
    shape: "rounded",
    hasFramingGuides: true,
  },
};

export const WithPhoto: Story = {
  args: {
    src: samplePhoto,
    alt: "Élise Dupont",
    size: "lg",
    shape: "rounded",
    hasFramingGuides: true,
  },
};

export const GhostOverlay: Story = {
  name: "Ghost Security Portrait",
  args: {
    src: samplePhoto,
    alt: "Ghost Portrait",
    size: "md",
    shape: "rounded",
    isGhost: true,
  },
};

export const Editable: Story = {
  name: "Editable Avatar",
  args: {
    src: samplePhoto,
    alt: "Editable Avatar",
    size: "xl",
    shape: "rounded",
    editable: true,
  },
};

export const IdPhoto: Story = {
  name: "ID Photo Format",
  args: {
    src: samplePhoto,
    alt: "ID Photo",
    size: "cnie",
    shape: "id-photo",
    hasFramingGuides: true,
  },
};

export const ShapeGallery: Story = {
  name: "All Shapes",
  render: () => {
    const shapes = [
      "circle",
      "square",
      "rounded",
      "squircle",
      "hexagon",
      "clover",
      "burst",
      "diamond",
      "pentagon",
      "pill",
      "id-photo",
    ] as const;
    return (
      <div className="flex flex-wrap items-end gap-4 p-6 bg-[var(--md-sys-color-surface-container)] rounded-2xl">
        {shapes.map((shape) => (
          <div key={shape} className="flex flex-col items-center gap-1">
            <Avatar
              src={samplePhoto}
              alt={`${shape} shape`}
              shape={shape}
              size="md"
            />
            <span className="text-[8px] font-mono font-bold tracking-wider uppercase text-[var(--solarized-text)]">
              {shape}
            </span>
          </div>
        ))}
      </div>
    );
  },
};

export const SizeComparison: Story = {
  render: () => {
    const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
    return (
      <div className="flex items-end gap-4 p-6 bg-[var(--md-sys-color-surface-container)] rounded-2xl">
        {sizes.map((size) => (
          <div key={size} className="flex flex-col items-center gap-1">
            <Avatar
              src={samplePhoto}
              alt={`${size} size`}
              shape="rounded"
              size={size}
            />
            <span className="text-[8px] font-mono font-bold tracking-wider uppercase text-[var(--solarized-text)]">
              {size}
            </span>
          </div>
        ))}
      </div>
    );
  },
};
