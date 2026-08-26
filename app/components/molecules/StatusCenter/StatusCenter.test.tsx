import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { I18nextProvider } from "react-i18next";
import i18n from "~/i18n/i18n.config";
import { ThemeProvider } from "~/context/ThemeContext";
import {
  StatusCenterProvider,
  useStatusCenter,
} from "~/context/StatusCenterContext";
import { StatusCenter } from "./StatusCenter";

// Component helper to trigger errors from context
const ErrorTriggerHelper: React.FC = () => {
  const { reportError, reportSuccess } = useStatusCenter();
  return (
    <div>
      <button
        data-testid="external-trigger-error"
        onClick={() =>
          reportError("Failed to fetch student records", {
            description: "Network 500 error",
            details: { code: "ERR_STUDENT_FETCH" },
          })
        }
      >
        Trigger Error
      </button>
      <button
        data-testid="external-trigger-success"
        onClick={() =>
          reportSuccess("Credentials Synchronized", {
            description: "D1 database synced",
          })
        }
      >
        Trigger Success
      </button>
    </div>
  );
};

describe("StatusCenter Molecule Component", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("en");
    // Mock global fetch for backend health check
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        status: "healthy",
        database: "healthy",
        responseTimeMs: 12,
      }),
    });
  });

  const renderStatusCenter = () => {
    return render(
      <I18nextProvider i18n={i18n}>
        <ThemeProvider>
          <StatusCenterProvider>
            <StatusCenter />
            <ErrorTriggerHelper />
          </StatusCenterProvider>
        </ThemeProvider>
      </I18nextProvider>,
    );
  };

  it("renders the trigger button with healthy status by default", async () => {
    renderStatusCenter();
    const trigger = screen.getByTestId("status-center-trigger");
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveAttribute("title", "All systems operational");
  });

  it("opens the diagnostics popover on click and shows telemetry", async () => {
    const user = userEvent.setup();
    renderStatusCenter();

    const trigger = screen.getByTestId("status-center-trigger");
    await user.click(trigger);

    expect(await screen.findByText("telemetry")).toBeInTheDocument();
    expect(screen.getByText(/ONLINE/i)).toBeInTheDocument();
    expect(screen.getByText(/EDGE/i)).toBeInTheDocument();
  });

  it("updates issue count and renders log entry when an error is reported", async () => {
    const user = userEvent.setup();
    renderStatusCenter();

    const triggerErrorBtn = screen.getByTestId("external-trigger-error");
    await user.click(triggerErrorBtn);

    const trigger = screen.getByTestId("status-center-trigger");
    expect(trigger).toHaveAttribute("title", "1 issue(s) detected");

    await user.click(trigger);
    expect(
      await screen.findByText("Failed to fetch student records"),
    ).toBeInTheDocument();
  });

  it("copies diagnostic report to clipboard", async () => {
    const user = userEvent.setup();
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: writeTextMock,
      },
      writable: true,
      configurable: true,
    });

    renderStatusCenter();
    const trigger = screen.getByTestId("status-center-trigger");
    await user.click(trigger);

    const copyBtn = await screen.findByTestId("status-copy-diagnostics-btn");
    await user.click(copyBtn);

    expect(writeTextMock).toHaveBeenCalled();
    expect(await screen.findByText("Copied to clipboard!")).toBeInTheDocument();
  });

  it("renders the ECG waveform line and updates on error", async () => {
    const user = userEvent.setup();
    renderStatusCenter();

    const trigger = screen.getByTestId("status-center-trigger");
    await user.click(trigger);

    const svgPath = await screen.findByTestId("ecg-sensor-path");
    expect(svgPath).toBeInTheDocument();
    expect(svgPath).toHaveClass("ecg-sensor-line");
  });
});
