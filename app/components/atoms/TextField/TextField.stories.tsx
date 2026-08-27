import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { fieldInput } from "styled-system/recipes";
import { TextField, type TextFieldProps } from "./TextField";
import { Badge } from "../Badge/Badge";

const StyledFieldContainer = styled("div", {
  base: {
    width: "full",
    maxWidth: "360px",
    p: "6",
    borderRadius: "2xl",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const StyledStack = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    gap: "4",
  },
});

const meta: Meta<typeof TextField> = {
  title: "Atoms/TextField",
  component: TextField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**TextField Atom Component**

State-of-the-art interactive input field combining Caelestia Shell liquid glass, MD3 geometry, and smooth spring-tactile animations:
- **Variants**: \`solid\`, \`glass\`, \`holo\`, \`paper\`
- **Geometry**: Concentric pill rounding (\`rounding="full"\`), \`rounding="xl"\`, \`rounding="lg"\`
- **Slots**: Integrated \`leadingIcon\`, \`trailingIcon\`, \`FieldLabel\`, and \`FieldHelperText\`
- **Interactive**: Dynamic focus ring with Solarized glow and specular reflection highlight
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    material: {
      control: "select",
      options: fieldInput.variantMap.material,
    },
    size: {
      control: "select",
      options: fieldInput.variantMap.size,
    },
    rounding: {
      control: "select",
      options: fieldInput.variantMap.rounding,
    },
    status: {
      control: "select",
      options: fieldInput.variantMap.status,
    },
    label: { control: "text" },
    placeholder: { control: "text" },
    helperText: { control: "text" },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof TextField>;

export const LiquidGlassPill: Story = {
  args: {
    label: "Identifiant Étudiant",
    placeholder: "ex: STD-2026-8560",
    helperText: "Format officiel de matricule universitaire",
    material: "glass",
    rounding: "full",
    leadingIcon: "Search",
  },
  render: (args: TextFieldProps) => (
    <StyledFieldContainer>
      <TextField {...args} />
    </StyledFieldContainer>
  ),
};

export const WithRequiredAndBadge: Story = {
  args: {
    label: "Clé Cryptographique EMV",
    required: true,
    placeholder: "Entrez votre clé de session",
    material: "glass",
    leadingIcon: "KeyRound",
    badge: (
      <Badge shape="pill" size="xs" color="warning" showDot pulseDot>
        SÉCURISÉ
      </Badge>
    ),
    helperText: "Chiffrement de bout en bout conforme ISO/IEC 7816",
  },
  render: (args: TextFieldProps) => (
    <StyledFieldContainer>
      <TextField {...args} />
    </StyledFieldContainer>
  ),
};

export const ValidationErrorState: Story = {
  args: {
    label: "Email Académique",
    defaultValue: "invalid.email@domain",
    status: "error",
    helperText: "Veuillez fournir une adresse email @aptispace.edu valide.",
    material: "glass",
    leadingIcon: "Mail",
  },
  render: (args: TextFieldProps) => (
    <StyledFieldContainer>
      <TextField {...args} />
    </StyledFieldContainer>
  ),
};

export const SuccessState: Story = {
  args: {
    label: "Jeton d'Accès Cloudflare",
    defaultValue: "cf_token_89421a8d0092",
    status: "success",
    helperText: "Jeton vérifié par le runtime Edge avec succès.",
    material: "glass",
    leadingIcon: "Lock",
    trailingIcon: "UserCheck",
  },
  render: (args: TextFieldProps) => (
    <StyledFieldContainer>
      <TextField {...args} />
    </StyledFieldContainer>
  ),
};

export const OutlinedAndFilledStyles: Story = {
  render: () => (
    <StyledFieldContainer>
      <StyledStack>
        <TextField
          label="Outlined Field"
          material="solid"
          placeholder="Outlined style placeholder"
          leadingIcon="Mail"
        />
        <TextField
          label="Filled Field"
          material="paper"
          placeholder="Filled style placeholder"
          leadingIcon="Lock"
        />
      </StyledStack>
    </StyledFieldContainer>
  ),
};
