import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { evaluateOnboardingProgress } from "../../core/onboarding/profile";
import { OnboardingRequirementsDock } from "./OnboardingRequirementsDock";

const meta: Meta<typeof OnboardingRequirementsDock> = {
  title: "Molecules/OnboardingRequirementsDock",
  component: OnboardingRequirementsDock,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  args: {
    submissionState: "idle",
    onValidate: () => undefined,
  },
};

export default meta;
type Story = StoryObj<typeof OnboardingRequirementsDock>;

export const Incomplete: Story = {
  args: {
    progress: evaluateOnboardingProgress(
      {
        firstName: "Alex",
        familyName: "",
        email: "",
        avatarUrl: "",
        role: "student",
      },
      "aptitek.io",
    ),
  },
};

export const ReadyToSubmit: Story = {
  args: {
    progress: evaluateOnboardingProgress(
      {
        firstName: "Alex",
        familyName: "MERCER",
        email: "alex.mercer@aptitek.io",
        avatarUrl: "",
        role: "student",
      },
      "aptitek.io",
    ),
  },
};
