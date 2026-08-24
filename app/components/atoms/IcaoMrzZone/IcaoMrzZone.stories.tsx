import type { Meta, StoryObj } from "@storybook/react-vite";
import { IcaoMrzZone } from "./IcaoMrzZone";

const meta: Meta<typeof IcaoMrzZone> = {
  title: "Atoms/IcaoMrzZone",
  component: IcaoMrzZone,
  tags: ["autodocs"],
  argTypes: {
    showValidation: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof IcaoMrzZone>;

export const ValidStudentMRZ: Story = {
  args: {
    showValidation: true,
    data: {
      documentCode: "I",
      issuingState: "FRA",
      documentNumber: "STU202688",
      birthDate: "050412",
      sex: "F",
      expiryDate: "270831",
      nationality: "FRA",
      surname: "DUPONT",
      givenNames: "ELISE MARIE",
      optionalData1: "APTISPACE",
    },
  },
};

export const CustomRawLines: Story = {
  args: {
    showValidation: true,
    lines: [
      "I<UTLA123456781SCH104<<<<<<<<<",
      "0401019M2806309UTL<<<<<<<<<<<7",
      "ALEXANDRE<<LEO<<<<<<<<<<<<<<<<",
    ],
  },
};
