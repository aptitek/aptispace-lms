import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { Label, type LabelProps } from "./Label";
import { Badge } from "~/components/atoms/Badge/Badge";

const StyledLabelContainer = styled("div", {
  base: {
    width: "full",
    maxWidth: "400px",
    display: "flex",
    flexDirection: "column",
    gap: "4",
    p: "6",
    borderRadius: "xl",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const meta: Meta<typeof Label> = {
  title: "Atoms/Label",
  component: Label,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Label Atom Component**

Unified text label with click-to-edit, companion badges, helper text, and validation feedback:
- **Variants**: \`default\`, \`mono\`, \`scifi\`, \`glass\`
- **Editable**: Click-to-edit inline with confirm and cancel controls
- **Helper & Error Text**: Integrated helper and error message slots
- **Required Indicator**: Required field marker
- **Badge Slot**: Inline companion badge
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "mono", "scifi", "glass"],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg"],
    },
    isEditable: { control: "boolean" },
    required: { control: "boolean" },
    editTrigger: {
      control: "select",
      options: ["click", "double-click", "icon"],
    },
    helperText: { control: "text" },
    errorText: { control: "text" },
    children: { control: "text" },
    value: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = {
  args: {
    children: "Nom de l'étudiant",
    size: "sm",
    variant: "default",
  },
  render: (args: LabelProps) => (
    <StyledLabelContainer>
      <Label {...args} />
    </StyledLabelContainer>
  ),
};

export const RequiredField: Story = {
  args: {
    children: "Matricule Étudiant",
    required: true,
    size: "sm",
    variant: "default",
  },
  render: (args: LabelProps) => (
    <StyledLabelContainer>
      <Label {...args} />
    </StyledLabelContainer>
  ),
};

export const SciFiMonospace: Story = {
  args: {
    children: "TERMINAL GATEWAY // NODE-01",
    variant: "scifi",
    size: "xs",
  },
  render: (args: LabelProps) => (
    <StyledLabelContainer>
      <Label {...args} />
    </StyledLabelContainer>
  ),
};

export const WithBadge: Story = {
  args: {
    children: "ISO/IEC 7816-2 Puce",
    size: "sm",
    badge: (
      <Badge material="glass" color="secondary" size="xs" showDot pulseDot>
        EMV ACTIVE
      </Badge>
    ),
  },
  render: (args: LabelProps) => (
    <StyledLabelContainer>
      <Label {...args} />
    </StyledLabelContainer>
  ),
};

export const WithHelperText: Story = {
  args: {
    children: "Numéro de carte",
    size: "sm",
    helperText: "Format requis : STD-2026-XXXX",
  },
  render: (args: LabelProps) => (
    <StyledLabelContainer>
      <Label {...args} />
    </StyledLabelContainer>
  ),
};

export const WithErrorText: Story = {
  args: {
    children: "Matricule étudiant",
    size: "sm",
    errorText: "Le matricule est invalide ou déjà enregistré.",
  },
  render: (args: LabelProps) => (
    <StyledLabelContainer>
      <Label {...args} />
    </StyledLabelContainer>
  ),
};

export const EditableLabel: Story = {
  name: "Editable (Click to Edit)",
  args: {
    value: "Jean Dupont",
    isEditable: true,
    editTrigger: "click",
    size: "md",
    variant: "default",
    helperText: "Cliquez pour modifier le nom",
  },
  render: (args: LabelProps) => (
    <StyledLabelContainer>
      <Label {...args} />
    </StyledLabelContainer>
  ),
};

export const AllVariants: Story = {
  name: "Variant Comparison",
  render: () => (
    <StyledLabelContainer>
      <Label variant="default" size="sm">
        Default Variant
      </Label>
      <Label variant="mono" size="sm">
        Mono Variant — Monospace
      </Label>
      <Label variant="scifi" size="sm">
        SCIFI VARIANT // UPPERCASE
      </Label>
      <Label variant="glass" size="sm">
        Glass Variant
      </Label>
    </StyledLabelContainer>
  ),
};
