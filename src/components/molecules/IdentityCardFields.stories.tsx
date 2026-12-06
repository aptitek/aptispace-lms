import type { Meta, StoryObj } from "@storybook/react-vite";
import { DEV_ONBOARDING_PROFILE } from "../../core/onboarding/profile";
import { IdentityCardFields } from "./IdentityCardFields";

const meta: Meta<typeof IdentityCardFields> = {
  title: "Molecules/IdentityCardFields",
  component: IdentityCardFields,
  args: {
    profile: {
      ...DEV_ONBOARDING_PROFILE,
      firstName: "Alex",
      familyName: "MERCER",
      email: "alex.mercer@aptitek.io",
    },
    cleanDomain: "aptitek.io",
    usernamePattern: "{first}.{last}",
    onFieldChange: () => undefined,
  },
};

export default meta;
type Story = StoryObj<typeof IdentityCardFields>;

export const Default: Story = {};
