import type { Meta, StoryObj } from "@storybook/react-vite";
import { MrzZone } from "./MrzZone";

const meta: Meta<typeof MrzZone> = {
  title: "Atoms/MrzZone",
  component: MrzZone,
  args: {
    showValidation: true,
    cardData: {
      documentCode: "I",
      issuingState: "APT",
      documentNumber: "0942",
      surname: "MERCER",
      givenNames: "ALEX",
    },
  },
};

export default meta;
type Story = StoryObj<typeof MrzZone>;

export const ValidCredential: Story = {};

export const InvalidCustomLines: Story = {
  args: {
    lines: ["INVALID", "MRZ", "LINES"],
    showValidation: true,
  },
};
