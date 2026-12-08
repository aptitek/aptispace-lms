import type { Meta, StoryObj } from "@storybook/react-vite";
import { DEV_SCHOOLS_CATALOG } from "../../core/schools/catalog";
import { SchoolCohortTimeline } from "./SchoolCohortTimeline";

const sampleSchool = DEV_SCHOOLS_CATALOG[0] ?? {
  id: "school-aptitek",
  name: "Aptitek",
  slug: "aptitek",
  city: "Paris",
  academicYears: [],
};

const meta: Meta<typeof SchoolCohortTimeline> = {
  title: "Molecules/SchoolCohortTimeline",
  component: SchoolCohortTimeline,
  args: {
    school: sampleSchool,
    selectedCohortId: "apt-26-m1",
    orientation: "horizontal",
    onSelectCohort: () => undefined,
    onAddCohort: () => undefined,
  },
};

export default meta;
type Story = StoryObj<typeof SchoolCohortTimeline>;

export const HorizontalDesktop: Story = {};
export const VerticalMobile: Story = {
  args: { orientation: "vertical" },
};
