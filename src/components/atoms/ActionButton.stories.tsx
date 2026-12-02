import { ActionButton, type ActionButtonProps } from "./ActionButton";

export default {
  title: "Atoms/ActionButton",
  component: ActionButton,
};

export const Primary: { readonly args: ActionButtonProps } = {
  args: { label: "Primary" },
};
