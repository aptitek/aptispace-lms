import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Label } from "./Label";
import { Badge } from "~/components/atoms/Badge/Badge";

const meta: Meta<typeof Label> = {
  title: "Atoms/Label",
  component: Label,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Label Atom Component**

Unified text label with click-to-edit, helper text, and error feedback:
- **Variants**: \`default\`, \`mono\`, \`scifi\`, \`glass\`
- **Editable**: Click-to-edit inline with confirm/cancel actions
- **Helper & Error Text**: Built-in helper and error text slots (replaces FieldLabel + FieldHelperText)
- **Required Indicator**: Animated star glyph for required fields
- **Badge Slot**: Inline badge companion tag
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
};

export const RequiredField: Story = {
  args: {
    children: "Matricule Étudiant",
    required: true,
    size: "sm",
    variant: "default",
  },
};

export const SciFiMonospace: Story = {
  args: {
    children: "TERMINAL GATEWAY // NODE-01",
    variant: "scifi",
    size: "xs",
  },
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
};

export const WithHelperText: Story = {
  args: {
    children: "Numéro de carte",
    size: "sm",
    helperText: "Format requis : STD-2026-XXXX",
  },
};

export const WithErrorText: Story = {
  args: {
    children: "Matricule étudiant",
    size: "sm",
    errorText: "Le matricule est invalide ou déjà enregistré.",
  },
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
};

export const EditableWithIcon: Story = {
  name: "Editable (Pencil Icon)",
  args: {
    value: "Master Computer Science",
    isEditable: true,
    editTrigger: "icon",
    size: "sm",
    variant: "mono",
  },
};

export const AllVariants: Story = {
  name: "Variant Comparison",
  render: () => (
    <div className="flex flex-col gap-4 p-4 bg-[var(--md-sys-color-surface-container)] rounded-xl">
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
    </div>
  ),
};
