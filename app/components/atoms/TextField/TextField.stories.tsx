import type { Meta, StoryObj } from "@storybook/react-vite";
import { TextField } from "./TextField";
import { Search, Lock, Mail, UserCheck, KeyRound } from "lucide-react";
import { Badge } from "../Badge/Badge";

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
- **Variants**: \`liquid-glass\` (frosted acrylic sheen), \`filled\`, \`outlined\`
- **Geometry**: Concentric pill rounding (\`rounding="full"\`), \`rounding="xl"\`, \`rounding="lg"\`
- **Slots**: Integrated \`leadingIcon\`, \`trailingIcon\`, \`FieldLabel\`, and \`FieldHelperText\`
- **Interactive**: Dynamic focus ring with Solarized Cyan/Blue glow and specular reflection highlight
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["liquid-glass", "filled", "outlined"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    rounding: {
      control: "select",
      options: ["full", "xl", "lg"],
    },
    status: {
      control: "select",
      options: ["idle", "error", "success", "info"],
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
    variant: "liquid-glass",
    rounding: "full",
    leadingIcon: <Search size={16} />,
  },
  render: (args) => (
    <div className="w-[360px] p-6 bg-slate-900 rounded-3xl">
      <TextField {...args} />
    </div>
  ),
};

export const WithRequiredAndBadge: Story = {
  args: {
    label: "Clé Cryptographique EMV",
    required: true,
    placeholder: "Entrez votre clé de session",
    variant: "liquid-glass",
    leadingIcon: <KeyRound size={16} />,
    badge: (
      <Badge shape="pill" size="xs" tone="warning" showDot pulseDot>
        SÉCURISÉ
      </Badge>
    ),
    helperText: "Chiffrement de bout en bout conforme ISO/IEC 7816",
  },
  render: (args) => (
    <div className="w-[380px] p-6 bg-slate-900 rounded-3xl">
      <TextField {...args} />
    </div>
  ),
};

export const ValidationErrorState: Story = {
  args: {
    label: "Email Académique",
    defaultValue: "invalid.email@domain",
    status: "error",
    helperText: "Veuillez fournir une adresse email @aptispace.edu valide.",
    variant: "liquid-glass",
    leadingIcon: <Mail size={16} />,
  },
  render: (args) => (
    <div className="w-[360px] p-6 bg-slate-900 rounded-3xl">
      <TextField {...args} />
    </div>
  ),
};

export const SuccessState: Story = {
  args: {
    label: "Jeton d'Accès Cloudflare",
    defaultValue: "cf_token_89421a8d0092",
    status: "success",
    helperText: "Jeton vérifié par le runtime Edge avec succès.",
    variant: "liquid-glass",
    leadingIcon: <Lock size={16} />,
    trailingIcon: (
      <UserCheck size={16} className="text-[var(--solarized-green)]" />
    ),
  },
  render: (args) => (
    <div className="w-[360px] p-6 bg-slate-900 rounded-3xl">
      <TextField {...args} />
    </div>
  ),
};

export const OutlinedAndFilledStyles: Story = {
  render: () => (
    <div className="w-[380px] p-6 bg-slate-900 rounded-3xl space-y-4">
      <TextField
        label="Outlined Field"
        variant="outlined"
        placeholder="Outlined style placeholder"
        leadingIcon={<Mail size={16} />}
      />
      <TextField
        label="Filled Field"
        variant="filled"
        placeholder="Filled style placeholder"
        leadingIcon={<Lock size={16} />}
      />
    </div>
  ),
};
