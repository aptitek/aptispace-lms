import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { TopBar, type TopBarProps } from "./TopBar";

const StyledTopBarWrapper = styled("div", {
  base: {
    width: "full",
    minWidth: { base: "320px", md: "700px" },
    borderRadius: "xl",
    overflow: "hidden",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const meta: Meta<typeof TopBar> = {
  title: "Organisms/TopBar",
  component: TopBar,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**TopBar Organism Component**

Sticky application top navigation bar with brand identity, global action controls, and session state:
- **Brand**: Interactive logo with subtle hover scaling
- **Controls**: Integrated \`StatusCenter\` telemetry, \`LanguageToggle\`, \`DevThemeToggle\`, and \`ZenithThemeToggle\`
- **Session Chip**: Display name, user initial avatar, impersonation warning badge, and sign-out action
        `,
      },
    },
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof TopBar>;

export const LoggedOut: Story = {
  args: {
    session: null,
  },
  render: (args: TopBarProps) => (
    <StyledTopBarWrapper>
      <TopBar {...args} />
    </StyledTopBarWrapper>
  ),
};

export const LoggedInStudent: Story = {
  args: {
    session: {
      userId: "usr_student_01",
      email: "alexandre.martin@aptispace.edu",
      displayName: "Alexandre Martin",
      role: "student",
      isImpersonating: false,
      expiresAt: Date.now() + 3600000,
    },
  },
  render: (args: TopBarProps) => (
    <StyledTopBarWrapper>
      <TopBar {...args} />
    </StyledTopBarWrapper>
  ),
};

export const ImpersonatingAdmin: Story = {
  args: {
    session: {
      userId: "usr_admin_01",
      email: "helena.vance@aptispace.edu",
      displayName: "Dr. Héléna Vance",
      role: "admin",
      isImpersonating: true,
      realAdminUserId: "usr_superadmin",
      expiresAt: Date.now() + 3600000,
    },
  },
  render: (args: TopBarProps) => (
    <StyledTopBarWrapper>
      <TopBar {...args} />
    </StyledTopBarWrapper>
  ),
};
