import type { Meta, StoryObj } from "@storybook/react-vite";
import { IncidentCardRow } from "./IncidentCardRow";

const meta: Meta<typeof IncidentCardRow> = {
  title: "Molecules/IncidentCardRow",
  component: IncidentCardRow,
  args: {
    item: {
      fingerprint: "fp_1111222233334444",
      traceId: "err_018bcfe5-6800-7abc-8def-112233445566",
      code: "NETWORK_TIMEOUT",
      explanation: "Le serveur met trop de temps à répondre.",
      route: "/settings/preferences",
      occurrences: 2,
      deliveryState: "queued",
    },
    copiedTrace: null,
    onCopy: () => {},
    onRetry: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof IncidentCardRow>;

export const QueuedIncident: Story = {};
export const ReportedIncident: Story = {
  args: {
    item: {
      fingerprint: "fp_5555666677778888",
      traceId: "err_018bcfe5-6800-7abc-8def-999999999999",
      code: "INTERNAL_UNEXPECTED",
      explanation: "Signalé automatiquement.",
      route: "/dashboard",
      occurrences: 1,
      deliveryState: "reported",
    },
  },
};
