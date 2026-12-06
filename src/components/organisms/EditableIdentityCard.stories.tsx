import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  buildOnboardingMrzData,
  DEV_ONBOARDING_PROFILE,
  DEV_ONBOARDING_SCHOOL,
} from "../../core/onboarding/profile";
import { EditableIdentityCard } from "./EditableIdentityCard";

const meta: Meta<typeof EditableIdentityCard> = {
  title: "Organisms/EditableIdentityCard",
  component: EditableIdentityCard,
  args: {
    institutionName: DEV_ONBOARDING_SCHOOL.name,
    schoolLogoUrl: DEV_ONBOARDING_SCHOOL.logoUrl,
    cohort: DEV_ONBOARDING_SCHOOL.defaultCohort,
    year: DEV_ONBOARDING_SCHOOL.cohortYear,
    emailDomain: DEV_ONBOARDING_SCHOOL.emailDomain,
    usernamePattern: DEV_ONBOARDING_SCHOOL.usernamePattern,
    profile: {
      ...DEV_ONBOARDING_PROFILE,
      firstName: "Alex",
      familyName: "MERCER",
      email: "alex.mercer@aptitek.io",
    },
    mrzData: buildOnboardingMrzData({
      schoolId: DEV_ONBOARDING_SCHOOL.id,
      firstName: "Alex",
      familyName: "MERCER",
    }),
    onFieldChange: () => undefined,
  },
};

export default meta;
type Story = StoryObj<typeof EditableIdentityCard>;

export const FilledStudentCard: Story = {};

export const BlankOnboardingCard: Story = {
  args: {
    profile: DEV_ONBOARDING_PROFILE,
    mrzData: buildOnboardingMrzData({ schoolId: DEV_ONBOARDING_SCHOOL.id }),
  },
};
