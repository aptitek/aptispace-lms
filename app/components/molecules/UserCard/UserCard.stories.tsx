import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { UserCard, type UserCardProps } from "./UserCard";
import { Button } from "~/components/atoms/Button";

const StyledCardStack = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    gap: "4",
    width: "full",
    maxWidth: "420px",
    p: "6",
    borderRadius: "2xl",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const meta: Meta<typeof UserCard> = {
  title: "Molecules/UserCard",
  component: UserCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**UserCard Molecule Component**

User profile card presentation with initials avatar, profile photo support, and custom action slots:
- **Variants**: \`default\`, \`compact\`, \`glass\`
- **Slots**: Integrated \`avatarSrc\`, \`role\` badge, \`subtext\`, and \`action\` button
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "compact", "glass"],
    },
    displayName: { control: "text" },
    email: { control: "text" },
    role: { control: "text" },
    badgeColor: {
      control: "select",
      options: ["primary", "secondary", "warning", "error", "info"],
    },
    avatarSrc: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof UserCard>;

export const DefaultWithInitial: Story = {
  args: {
    displayName: "Alexandre Martin",
    email: "alexandre.martin@aptispace.edu",
    role: "Étudiant",
    badgeColor: "secondary",
    variant: "default",
  },
  render: (args: UserCardProps) => (
    <StyledCardStack>
      <UserCard {...args} />
    </StyledCardStack>
  ),
};

export const WithAvatarAndAction: Story = {
  args: {
    displayName: "Élise Dupont",
    email: "elise.dupont@aptispace.edu",
    role: "Admin",
    badgeColor: "warning",
    avatarSrc:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    variant: "default",
    action: (
      <Button material="paper" color="secondary" size="sm">
        Gérer
      </Button>
    ),
  },
  render: (args: UserCardProps) => (
    <StyledCardStack>
      <UserCard {...args} />
    </StyledCardStack>
  ),
};

export const CompactAndGlassVariants: Story = {
  name: "Compact & Glass Variants",
  render: () => (
    <StyledCardStack>
      <UserCard
        displayName="Alexandre Martin"
        email="alexandre.martin@aptispace.edu"
        role="Étudiant"
        variant="compact"
      />
      <UserCard
        displayName="Dr. Héléna Vance"
        email="helena.vance@aptispace.edu"
        role="Admin"
        badgeColor="warning"
        variant="glass"
      />
    </StyledCardStack>
  ),
};
