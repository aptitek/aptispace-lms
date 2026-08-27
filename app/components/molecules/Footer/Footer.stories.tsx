import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Footer, type FooterProps } from "./Footer";

const meta: Meta<typeof Footer> = {
  title: "Molecules/Footer",
  component: Footer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Footer Molecule Component**

Brand footer featuring the localized "Crafted by Aptitek" badge with external link and tactile feedback:
- **Responsive**: Adapts gracefully across desktop and mobile screens
- **Theming**: Liquid glass badge substrate synchronized with theme tokens
        `,
      },
    },
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof Footer>;

export const Default: Story = {
  render: (args: FooterProps) => <Footer {...args} />,
};
