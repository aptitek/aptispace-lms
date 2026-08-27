import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTranslation } from "react-i18next";
import { styled } from "styled-system/jsx";
import { button } from "styled-system/recipes";
import { Button, type ButtonProps } from "./Button";

const StyledButtonRow = styled("div", {
  base: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "3",
  },
});

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Button Atom Component**

State-of-the-art interactive button adhering to Caelestia Shell and Material 3 design:
- **Materials**: \`solid\`, \`paper\`, \`glass\`, \`holo\`
- **Shapes**: \`rounded\`, \`pill\`, \`square\`, \`squircle\`
- **Sizes**: \`sm\`, \`md\`, \`lg\`
- **Colors**: \`primary\`, \`secondary\`, \`success\`, \`warning\`, \`error\`, \`info\`, \`debug\`
- **Icons**: Standardized \`leftIcon\` and \`rightIcon\` powered by \`Icon\` atom
- **States**: Built-in \`isLoading\` spinner, disabled, and focus-visible rings
        `,
      },
    },
    layout: "centered",
  },
  argTypes: {
    shape: {
      control: "select",
      options: button.variantMap.shape,
    },
    material: {
      control: "select",
      options: button.variantMap.material,
    },
    color: {
      control: "select",
      options: button.variantMap.color,
    },
    size: {
      control: "select",
      options: button.variantMap.size,
    },
    isLoading: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
    children: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Solid: Story = {
  args: {
    material: "solid",
    color: "primary",
    shape: "rounded",
    size: "md",
  },
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return <Button {...args}>{args.children || t("actions.submit")}</Button>;
  },
};

export const Paper: Story = {
  args: {
    material: "paper",
    color: "error",
    shape: "rounded",
    size: "md",
  },
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return <Button {...args}>{args.children || t("actions.delete")}</Button>;
  },
};

export const Loading: Story = {
  args: {
    isLoading: true,
    material: "solid",
    color: "primary",
    size: "md",
  },
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return <Button {...args}>{args.children || t("actions.loading")}</Button>;
  },
};

export const Glass: Story = {
  args: {
    material: "glass",
    color: "secondary",
    leftIcon: "Sparkles",
    size: "md",
  },
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return (
      <Button {...args}>
        {args.children || t("actions.refresh", "Glass Material")}
      </Button>
    );
  },
};

export const Holo: Story = {
  args: {
    material: "holo",
    color: "info",
    leftIcon: "Shield",
    size: "md",
  },
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return (
      <Button {...args}>
        {args.children || t("actions.verified", "Holo Finish")}
      </Button>
    );
  },
};

export const WithIcons: Story = {
  render: () => {
    const { t } = useTranslation();
    return (
      <StyledButtonRow>
        <Button leftIcon="Sparkles" material="solid" color="primary">
          {t("actions.submit")}
        </Button>
        <Button rightIcon="LogOut" material="paper" color="error">
          {t("actions.delete")}
        </Button>
        <Button
          leftIcon="Shield"
          rightIcon="Check"
          material="glass"
          color="success"
        >
          {t("actions.save")}
        </Button>
        <Button leftIcon="Sparkles" material="holo" color="secondary">
          Holo
        </Button>
      </StyledButtonRow>
    );
  },
};
