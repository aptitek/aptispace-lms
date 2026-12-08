import type { Meta, StoryObj } from "@storybook/react-vite";
import { DEV_ONBOARDING_PROFILE } from "../../core/onboarding/profile";
import { RailUserAvatar } from "./RailUserAvatar";

const meta = {
  title: "Molecules/RailUserAvatar",
  component: RailUserAvatar,
  args: {
    profile: {
      ...DEV_ONBOARDING_PROFILE,
      firstName: "Camille",
      familyName: "MARTIN",
    },
    locale: "en",
    isImpersonating: false,
    onLogout: () => {},
  },
} satisfies Meta<typeof RailUserAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Student: Story = {};

export const Instructor: Story = {
  args: {
    profile: {
      ...DEV_ONBOARDING_PROFILE,
      firstName: "Ada",
      familyName: "LOVELACE",
      role: "instructor",
    },
  },
};

export const AdminImpersonating: Story = {
  args: {
    profile: {
      ...DEV_ONBOARDING_PROFILE,
      firstName: "Alex",
      familyName: "MERCER",
      role: "admin",
    },
    isImpersonating: true,
    onStopImpersonating: () => {},
  },
};
