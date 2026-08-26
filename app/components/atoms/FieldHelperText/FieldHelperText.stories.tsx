import type { Meta, StoryObj } from "@storybook/react-vite";
import { FieldHelperText } from "./FieldHelperText";

const meta: Meta<typeof FieldHelperText> = {
  title: "Atoms/FieldHelperText",
  component: FieldHelperText,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**FieldHelperText Atom Component**

Microcopy and accessible validation feedback:
- **Statuses**: \`idle\`, \`error\`, \`success\`, \`info\`
- **Accessibility**: Sets \`role="alert"\` on error status
- **Animation**: Animated entrance with \`motion-fade-through\` and spring icon alignment
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    status: {
      control: "select",
      options: ["idle", "error", "success", "info"],
    },
    showIcon: { control: "boolean" },
    children: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof FieldHelperText>;

export const IdleDescription: Story = {
  args: {
    children: "Format requis : STD-2026-XXXX",
    status: "idle",
  },
};

export const ErrorValidation: Story = {
  args: {
    children: "Le matricule étudiant est invalide ou déjà enregistré.",
    status: "error",
  },
};

export const SuccessVerified: Story = {
  args: {
    children: "Identité cryptographique vérifiée avec succès.",
    status: "success",
  },
};

export const InfoNotice: Story = {
  args: {
    children: "Le jeton de session expire dans 24 heures.",
    status: "info",
  },
};
