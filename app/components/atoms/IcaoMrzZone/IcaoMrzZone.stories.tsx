import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { IcaoMrzZone, type IcaoMrzZoneProps } from "./IcaoMrzZone";

const StyledMrzContainer = styled("div", {
  base: {
    width: "full",
    maxWidth: "420px",
    p: "4",
    borderRadius: "xl",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const meta: Meta<typeof IcaoMrzZone> = {
  title: "Atoms/IcaoMrzZone",
  component: IcaoMrzZone,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**IcaoMrzZone Atom Component**

ICAO 9303 Part 5 TD1 Machine Readable Zone renderer with live checksum validation:
- **Format**: 3 lines × 30 characters in OCR-B monospace typography
- **Validation**: Live ISO 7064 check digit verification with visual validation badge
- **Input Modes**: Pass structured field data (\`data\`) or raw OCR lines (\`lines\`)
        `,
      },
    },
    layout: "centered",
  },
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
  render: (args: IcaoMrzZoneProps) => (
    <StyledMrzContainer>
      <IcaoMrzZone {...args} />
    </StyledMrzContainer>
  ),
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
  render: (args: IcaoMrzZoneProps) => (
    <StyledMrzContainer>
      <IcaoMrzZone {...args} />
    </StyledMrzContainer>
  ),
};
