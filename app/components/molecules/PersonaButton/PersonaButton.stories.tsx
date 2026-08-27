import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { PersonaButton, type PersonaButtonProps } from "./PersonaButton";

const StyledPersonaGrid = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    gap: "3",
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

const meta: Meta<typeof PersonaButton> = {
  title: "Molecules/PersonaButton",
  component: PersonaButton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**PersonaButton Molecule Component**

Quick-switch dev persona login button with role indicators and tactile spring animations:
- **Roles**: \`admin\` and \`student\` with customized avatar tints and icon styling
- **Animations**: Micro-tactile elevation and icon nudge on hover
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    name: { control: "text" },
    role: { control: "text" },
    email: { control: "text" },
    iconType: {
      control: "radio",
      options: ["admin", "student"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof PersonaButton>;

export const StudentPersona: Story = {
  args: {
    name: "Alexandre Martin",
    role: "Étudiant",
    email: "alexandre.martin@aptispace.edu",
    iconType: "student",
  },
  render: (args: PersonaButtonProps) => (
    <StyledPersonaGrid>
      <PersonaButton {...args} />
    </StyledPersonaGrid>
  ),
};

export const AdminPersona: Story = {
  args: {
    name: "Dr. Héléna Vance",
    role: "Admin",
    email: "helena.vance@aptispace.edu",
    iconType: "admin",
  },
  render: (args: PersonaButtonProps) => (
    <StyledPersonaGrid>
      <PersonaButton {...args} />
    </StyledPersonaGrid>
  ),
};

export const PersonaList: Story = {
  name: "Persona Quick-Login List",
  render: () => (
    <StyledPersonaGrid>
      <PersonaButton
        name="Alexandre Martin"
        role="Étudiant"
        email="alexandre.martin@aptispace.edu"
        iconType="student"
      />
      <PersonaButton
        name="Dr. Héléna Vance"
        role="Admin"
        email="helena.vance@aptispace.edu"
        iconType="admin"
      />
    </StyledPersonaGrid>
  ),
};
