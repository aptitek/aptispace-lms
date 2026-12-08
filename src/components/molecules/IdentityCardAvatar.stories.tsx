import type { Meta, StoryObj } from "@storybook/react-vite";
import { DEV_ONBOARDING_PROFILE } from "../../core/onboarding/profile";
import { IdentityCardAvatar } from "./IdentityCardAvatar";

const meta: Meta<typeof IdentityCardAvatar> = {
  title: "Molecules/IdentityCardAvatar",
  component: IdentityCardAvatar,
  args: {
    profile: DEV_ONBOARDING_PROFILE,
  },
};

export default meta;
type Story = StoryObj<typeof IdentityCardAvatar>;

export const Default: Story = {};

export const Instructor: Story = {
  args: {
    profile: {
      ...DEV_ONBOARDING_PROFILE,
      role: "instructor",
      githubUsername: "prof-ada",
    },
  },
};

export const Admin: Story = {
  args: {
    profile: {
      ...DEV_ONBOARDING_PROFILE,
      role: "admin",
      githubUsername: "sys-admin",
    },
  },
};
