import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { MainLayout, type MainLayoutProps } from "./MainLayout";
import { UserCard } from "~/components/molecules/UserCard";
import { Footer } from "~/components/molecules/Footer";

const StyledContentBox = styled("div", {
  base: {
    p: "8",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "6",
  },
});

const StyledLayoutPreview = styled("div", {
  base: {
    width: "full",
    minWidth: { base: "320px", md: "800px" },
    minHeight: "450px",
    borderRadius: "2xl",
    overflow: "hidden",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const meta: Meta<typeof MainLayout> = {
  title: "Templates/MainLayout",
  component: MainLayout,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**MainLayout Template Component**

Core application scaffold integrating the sticky TopBar organism, flexible main body area, and responsive view containment:
- **Sticky Navigation**: Automatically renders TopBar with active authentication session
- **Flex Shell**: Expands to full viewport height with semantic layout tokens
        `,
      },
    },
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof MainLayout>;

export const DefaultLayout: Story = {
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
  render: (args: MainLayoutProps) => (
    <StyledLayoutPreview>
      <MainLayout {...args}>
        <StyledContentBox>
          <UserCard
            displayName="Alexandre Martin"
            email="alexandre.martin@aptispace.edu"
            role="Étudiant"
            badgeColor="secondary"
          />
          <Footer />
        </StyledContentBox>
      </MainLayout>
    </StyledLayoutPreview>
  ),
};

export const LoggedOutLayout: Story = {
  args: {
    session: null,
  },
  render: (args: MainLayoutProps) => (
    <StyledLayoutPreview>
      <MainLayout {...args}>
        <StyledContentBox>
          <p>Logged out public view content.</p>
          <Footer />
        </StyledContentBox>
      </MainLayout>
    </StyledLayoutPreview>
  ),
};
