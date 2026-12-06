import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardGuilloche } from "./CardGuilloche";

const meta: Meta<typeof CardGuilloche> = {
  title: "Atoms/CardGuilloche",
  component: CardGuilloche,
  args: {
    seed: "Aptitek",
  },
};

export default meta;
type Story = StoryObj<typeof CardGuilloche>;

export const FrontSecurityMesh: Story = {};

export const BackAcademyMesh: Story = {
  args: {
    seed: "AptiSpace Academy",
  },
};
