import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { styled } from "styled-system/jsx";
import { StatusCenter, type StatusCenterProps } from "./StatusCenter";

const StyledStatusContainer = styled("div", {
  base: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "260px",
    p: "8",
    borderRadius: "2xl",
    bg: "bg.surface",
    borderWidth: "1px",
    borderStyle: "solid",
    borderColor: "border.default",
    gap: "4",
  },
});

const StyledCaption = styled("span", {
  base: {
    fontSize: "xs",
    fontFamily: "var(--font-mono)",
    color: "fg.muted",
  },
});

const meta: Meta<typeof StatusCenter> = {
  title: "Molecules/StatusCenter",
  component: StatusCenter,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
**StatusCenter Molecule Component**

Terminal-inspired real-time telemetry center with Ark UI Popover and animated ECG sensor wave:
- **Telemetry Popover**: Beacon trigger indicating live system state, latency, and active errors
- **ECG Phosphor Wave**: Material Bezier waveform reflecting real-time heartbeat and error stress
- **Diagnostic Tools**: Live log stream, ping backend trigger, and copy diagnostics report
        `,
      },
    },
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof StatusCenter>;

export const Default: Story = {
  render: (args: StatusCenterProps) => (
    <StyledStatusContainer>
      <StyledCaption>
        Click the telemetry beacon to open the diagnostics terminal
      </StyledCaption>
      <StatusCenter {...args} />
    </StyledStatusContainer>
  ),
};
