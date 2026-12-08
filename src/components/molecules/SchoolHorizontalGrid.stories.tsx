import type { Meta, StoryObj } from "@storybook/react-vite";
import { DEV_SCHOOLS_CATALOG } from "../../core/schools/catalog";
import { SchoolHorizontalGrid } from "./SchoolHorizontalGrid";

const meta: Meta<typeof SchoolHorizontalGrid> = {
  title: "Molecules/SchoolHorizontalGrid",
  component: SchoolHorizontalGrid,
  args: {
    schools: DEV_SCHOOLS_CATALOG,
    selectedSchoolId: "school-aptitek",
    onSelectSchool: () => undefined,
    onAddSchool: () => undefined,
  },
};

export default meta;
type Story = StoryObj<typeof SchoolHorizontalGrid>;

export const Default: Story = {};
