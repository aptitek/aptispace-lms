import type { Meta, StoryObj } from "@storybook/react-vite";
import { CardElectronics } from "./CardElectronics";

const meta: Meta<typeof CardElectronics> = {
  title: "Atoms/CardElectronics",
  component: CardElectronics,
  args: {
    side: "front",
    chipView: "back",
  },
};

export default meta;
type Story = StoryObj<typeof CardElectronics>;

export const FrontBackviewCavity: Story = {};

export const BackGoldContacts: Story = {
  args: {
    side: "back",
    chipView: "front",
  },
};
