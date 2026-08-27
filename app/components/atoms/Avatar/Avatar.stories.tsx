import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { Avatar, type AvatarProps } from "./Avatar";

const StyledShapeGallery = styled("div", {
  base: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "flex-end",
    gap: "4",
    p: "6",
    bg: "bg.surface",
    borderRadius: "2xl",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const StyledShapeItem = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1.5",
  },
});

const StyledCaption = styled("span", {
  base: {
    fontSize: "3xs",
    fontFamily: "var(--font-mono)",
    fontWeight: "bold",
    letterSpacing: "wider",
    textTransform: "uppercase",
    color: "fg.muted",
  },
});

const meta: Meta<typeof Avatar> = {
  title: "Atoms/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Avatar Atom Component**

Multi-shape avatar with editable image management, crosshair framing guides, and non-stretching portrait rendering:
- **Shapes**: \`circle\`, \`square\`, \`rounded\`, \`squircle\`, \`hexagon\`, \`clover\`, \`burst\`, \`diamond\`, \`pentagon\`, \`pill\`, \`id-photo\`
- **Sizes**: \`xs\`, \`sm\`, \`md\`, \`lg\`, \`xl\`, \`cnie\`
- **Editable**: URL input, file browse, clipboard paste, and reset via \`editable\` prop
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
  render: (args: AvatarProps) => <Avatar {...args} />,
};

export const WithPhoto: Story = {
  args: {
    src: samplePhoto,
    alt: "Élise Dupont",
    size: "lg",
    shape: "rounded",
    hasFramingGuides: true,
  },
  render: (args: AvatarProps) => <Avatar {...args} />,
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
  render: (args: AvatarProps) => <Avatar {...args} />,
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
  render: (args: AvatarProps) => <Avatar {...args} />,
};

export const IdPhoto: Story = {
  name: "ID Photo Format (CNIE)",
  args: {
    src: samplePhoto,
    alt: "ID Photo",
    size: "cnie",
    shape: "id-photo",
    hasFramingGuides: true,
  },
  render: (args: AvatarProps) => <Avatar {...args} />,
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
      <StyledShapeGallery>
        {shapes.map((shape) => (
          <StyledShapeItem key={shape}>
            <Avatar
              src={samplePhoto}
              alt={`${shape} shape`}
              shape={shape}
              size="md"
            />
            <StyledCaption>{shape}</StyledCaption>
          </StyledShapeItem>
        ))}
      </StyledShapeGallery>
    );
  },
};

export const SizeComparison: Story = {
  name: "All Sizes",
  render: () => {
    const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

    return (
      <StyledShapeGallery>
        {sizes.map((size) => (
          <StyledShapeItem key={size}>
            <Avatar
              src={samplePhoto}
              alt={`${size} size`}
              shape="rounded"
              size={size}
            />
            <StyledCaption>{size}</StyledCaption>
          </StyledShapeItem>
        ))}
      </StyledShapeGallery>
    );
  },
};
