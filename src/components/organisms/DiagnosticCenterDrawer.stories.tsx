import type { Meta, StoryObj } from "@storybook/react-vite";
import { DiagnosticCenterDrawer } from "./DiagnosticCenterDrawer";

const meta: Meta<typeof DiagnosticCenterDrawer> = {
  title: "Organisms/DiagnosticCenterDrawer",
  component: DiagnosticCenterDrawer,
  args: {
    isOpen: true,
    connectivityLabel: "Synchronisé",
    pendingMutations: 1,
    incidents: [
      {
        fingerprint: "fp_0011223344556677",
        traceId: "err_018bcfe5-6800-7abc-8def-112233445566",
        code: "INTERNAL_UNEXPECTED",
        explanation: "Une erreur inattendue a été isolée.",
        route: "/dashboard",
        occurrences: 2,
        deliveryState: "reported",
      },
    ],
    onClose: () => {},
    onRetryFlush: () => {},
    onClearIncidents: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof DiagnosticCenterDrawer>;

export const WithIncident: Story = {};
export const EmptyNominal: Story = {
  args: { incidents: [], pendingMutations: 0 },
};
