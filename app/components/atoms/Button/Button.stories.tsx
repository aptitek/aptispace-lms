import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTranslation } from "react-i18next";
import { button } from "styled-system/recipes";
import { Button, type ButtonProps } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
  tags: ["autodocs"],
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
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Solid: Story = {
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return (
      <Button {...args} material="solid" color="primary">
        {t("actions.submit")}
      </Button>
    );
  },
};

export const Paper: Story = {
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return (
      <Button {...args} material="paper" color="error">
        {t("actions.delete")}
      </Button>
    );
  },
};

export const Loading: Story = {
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return (
      <Button {...args} isLoading>
        {t("actions.loading")}
      </Button>
    );
  },
};

export const Glass: Story = {
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return (
      <Button {...args} material="glass" color="secondary" leftIcon="Sparkles">
        {t("actions.refresh", "Glass Material")}
      </Button>
    );
  },
};

export const Holo: Story = {
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return (
      <Button {...args} material="holo" color="info" leftIcon="Shield">
        {t("actions.verified", "Holo Finish")}
      </Button>
    );
  },
};

export const WithIcons: Story = {
  render: () => {
    const { t } = useTranslation();
    return (
      <div className="flex items-center gap-3">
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
      </div>
    );
  },
};
