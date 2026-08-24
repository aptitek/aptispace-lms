import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTranslation } from "react-i18next";
import { Button, type ButtonProps } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "danger", "outline"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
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

export const Primary: Story = {
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return <Button {...args}>{t("actions.submit")}</Button>;
  },
};

export const Secondary: Story = {
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return (
      <Button {...args} variant="secondary">
        {t("actions.cancel")}
      </Button>
    );
  },
};

export const Danger: Story = {
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return (
      <Button {...args} variant="danger">
        {t("actions.delete")}
      </Button>
    );
  },
};

export const Outline: Story = {
  render: (args: ButtonProps) => {
    const { t } = useTranslation();
    return (
      <Button {...args} variant="outline">
        {t("actions.edit")}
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

export const AllSizes: Story = {
  render: () => {
    const { t } = useTranslation();
    return (
      <div className="flex items-center gap-3">
        <Button size="sm">{t("actions.save")}</Button>
        <Button size="md">{t("actions.save")}</Button>
        <Button size="lg">{t("actions.save")}</Button>
      </div>
    );
  },
};
