import type { Meta, StoryObj } from "@storybook/react-vite";
import { DEV_SCHOOLS_CATALOG } from "../../core/schools/catalog";
import { SchoolTile } from "./SchoolTile";

const fallbackFixture = {
  id: "school-fallback",
  name: "Nova Tech Institute",
  slug: "nova-tech",
  city: "Lyon",
  academicYears: [],
};
const withLogo = DEV_SCHOOLS_CATALOG[0] ?? fallbackFixture;
const withFallback = DEV_SCHOOLS_CATALOG[1] ?? fallbackFixture;

const meta: Meta<typeof SchoolTile> = {
  title: "Atoms/SchoolTile",
  component: SchoolTile,
  args: {
    school: withLogo,
    selected: true,
    onSelect: () => undefined,
  },
};

export default meta;
type Story = StoryObj<typeof SchoolTile>;

export const WithLogoSelected: Story = {};
export const WithTextFallback: Story = {
  args: { school: withFallback, selected: false },
};
