import type { Meta, StoryObj } from "@storybook/react-vite";
import { PillBadge } from "./PillBadge";
import { Sparkles, Shield, Cpu, Zap, Star } from "lucide-react";

const meta: Meta<typeof PillBadge> = {
  title: "Atoms/PillBadge",
  component: PillBadge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**PillBadge Atom Component**

Liquid glass rounded-full status pill badge adhering strictly to Solarized color scales:
- **Variants**: \`cyan\`, \`blue\`, \`gold\`, \`green\`, \`magenta\`, \`violet\`, \`glass\`
- **Interactive**: Spring-tactile feedback on hover with glowing specular halo
- **Pulsing Dot**: Animated status indicator dot
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["cyan", "blue", "gold", "green", "magenta", "violet", "glass"],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md"],
    },
    showDot: { control: "boolean" },
    pulseDot: { control: "boolean" },
    interactive: { control: "boolean" },
    children: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof PillBadge>;

export const DefaultCyanPill: Story = {
  args: {
    children: "ACTIVE CREDENTIAL",
    variant: "cyan",
    size: "sm",
  },
};

export const PulsingStatusDot: Story = {
  args: {
    children: "EDGE GATEWAY ONLINE",
    variant: "green",
    size: "sm",
    showDot: true,
    pulseDot: true,
  },
};

export const GoldAdminBadge: Story = {
  args: {
    children: "ADMINISTRATOR",
    variant: "gold",
    size: "sm",
    icon: <Shield size={12} />,
    interactive: true,
  },
};

export const LiquidGlassSpecular: Story = {
  args: {
    children: "ISO/IEC 7810 ID-1",
    variant: "glass",
    size: "md",
    icon: <Cpu size={14} />,
    interactive: true,
  },
};

export const MagentaAlphaTrack: Story = {
  args: {
    children: "ALPHA v0.3",
    variant: "magenta",
    size: "xs",
    icon: <Sparkles size={11} />,
  },
};

export const VioletInteractivePill: Story = {
  args: {
    children: "CLOUD CLUSTER",
    variant: "violet",
    size: "sm",
    icon: <Zap size={12} />,
    interactive: true,
  },
};

export const BadgeCollection: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3 p-6 bg-slate-950 rounded-2xl">
      <PillBadge variant="cyan" size="sm" showDot pulseDot>
        CYAN
      </PillBadge>
      <PillBadge variant="blue" size="sm" icon={<Cpu size={12} />}>
        BLUE
      </PillBadge>
      <PillBadge variant="gold" size="sm" showDot pulseDot>
        GOLD
      </PillBadge>
      <PillBadge variant="green" size="sm" icon={<Star size={12} />}>
        GREEN
      </PillBadge>
      <PillBadge variant="magenta" size="sm" icon={<Sparkles size={12} />}>
        MAGENTA
      </PillBadge>
      <PillBadge variant="violet" size="sm">
        VIOLET
      </PillBadge>
      <PillBadge variant="glass" size="sm" interactive>
        LIQUID GLASS
      </PillBadge>
    </div>
  ),
};
