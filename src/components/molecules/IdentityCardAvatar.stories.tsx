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
