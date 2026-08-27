import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { Toaster, toast } from "./Toaster";
import { Button } from "~/components/atoms/Button";

const StyledToastGrid = styled("div", {
  base: {
    display: "flex",
    flexWrap: "wrap",
    gap: "3",
    p: "6",
    borderRadius: "2xl",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
  },
});

const meta: Meta<typeof Toaster> = {
  title: "Atoms/Toast",
  component: Toaster,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**Toast Atom Component**

Sonner-powered toast alert engine fully styled and theme-synchronized:
- **Theme Auto-sync**: Automatically mirrors active Light / Dark / Dev color mode
- **Durations**: Standardized default timeout with persistent action alerts
- **Triggers**: Dispatch \`toast.success\`, \`toast.error\`, \`toast.info\`, \`toast.warning\`, or action alerts
        `,
      },
    },
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof Toaster>;

export const InteractiveToasts: Story = {
  name: "Interactive Toast Alerts",
  render: () => (
    <>
      <Toaster position="bottom-right" richColors />
      <StyledToastGrid>
        <Button
          material="solid"
          color="success"
          leftIcon="Check"
          onClick={() =>
            toast.success("Authentification réussie", {
              description: "Session active sur Cloudflare Edge.",
            })
          }
        >
          Success Toast
        </Button>

        <Button
          material="solid"
          color="error"
          leftIcon="X"
          onClick={() =>
            toast.error("Erreur de synchronisation", {
              description: "Impossible de joindre le nœud de télémétrie.",
            })
          }
        >
          Error Toast
        </Button>

        <Button
          material="solid"
          color="warning"
          leftIcon="Shield"
          onClick={() =>
            toast.warning("Certificat expirant", {
              description: "Renouvellement requis sous 48 heures.",
            })
          }
        >
          Warning Toast
        </Button>

        <Button
          material="glass"
          color="secondary"
          leftIcon="Sparkles"
          onClick={() =>
            toast.info("Mise à jour disponible", {
              description: "Nouvelle version déployée sur le réseau.",
            })
          }
        >
          Info Toast
        </Button>
      </StyledToastGrid>
    </>
  ),
};
