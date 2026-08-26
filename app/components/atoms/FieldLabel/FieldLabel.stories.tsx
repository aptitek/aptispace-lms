import type { Meta, StoryObj } from "@storybook/react-vite";
import { FieldLabel } from "./FieldLabel";
import { PillBadge } from "../PillBadge/PillBadge";

const meta: Meta<typeof FieldLabel> = {
  title: "Atoms/FieldLabel",
  component: FieldLabel,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**FieldLabel Atom Component**

Standardized typography label following the Caelestia Shell / MD3 design system:
- **Typography**: Recursive Variable font with \`CASL: 0.6\` and \`CRSV: 0.5\` for authentic personality
- **Variants**: \`default\`, \`mono\`, \`scifi\` (Solarized cyan glow), \`glass\`
- **Interactive**: Displays pulsing star indicator when \`required\` is set and interactive badge tags
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "md"],
    },
    variant: {
      control: "select",
      options: ["default", "mono", "scifi", "glass"],
    },
    required: { control: "boolean" },
    children: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof FieldLabel>;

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

export const WithBadgeTag: Story = {
  args: {
    children: "ISO/IEC 7816-2 Puce",
    size: "sm",
    badge: (
      <PillBadge size="xs" variant="cyan" showDot pulseDot>
        EMV ACTIVE
      </PillBadge>
    ),
  },
};
