import type { Meta, StoryObj } from "@storybook/react-vite";
import { DEV_SCHOOLS_CATALOG } from "../../core/schools/catalog";
import { SchoolsDirectoryWorkspace } from "./SchoolsDirectoryWorkspace";

const meta: Meta<typeof SchoolsDirectoryWorkspace> = {
  title: "Organisms/SchoolsDirectoryWorkspace",
  component: SchoolsDirectoryWorkspace,
  args: {
    schools: DEV_SCHOOLS_CATALOG,
    onNotify: () => undefined,
  },
};

export default meta;
type Story = StoryObj<typeof SchoolsDirectoryWorkspace>;

export const Default: Story = {};
export const EmptyCatalog: Story = {
  args: { schools: [] },
};
