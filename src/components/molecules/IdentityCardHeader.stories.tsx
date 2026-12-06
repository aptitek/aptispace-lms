import type { Meta, StoryObj } from "@storybook/react-vite";
import { IdentityCardHeader } from "./IdentityCardHeader";

const meta: Meta<typeof IdentityCardHeader> = {
  title: "Molecules/IdentityCardHeader",
  component: IdentityCardHeader,
  args: {
    institutionName: "Aptitek",
    schoolLogoUrl: "/aptitek-logo.svg",
    role: "student",
  },
};

export default meta;
type Story = StoryObj<typeof IdentityCardHeader>;

export const StudentCohort: Story = {
  args: {
    cohort: { diploma: "M", year: 1, tags: ["IA", "Dev"] },
    year: "2026",
  },
};

export const InstructorAllCohorts: Story = {
  args: {
    role: "instructor",
  },
};
