import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test } from "vitest";
import { createAppI18n } from "../i18n/instance";
import { createBrowserClientRuntime } from "../runtime";
import {
  resolveSystemIndicator,
  SystemStatusProvider,
  useSystemStatus,
} from "./system-status-context";

afterEach(() => {
  cleanup();
});

function ProbeConsumer() {
  const sys = useSystemStatus();
  return (
    <div>
      <span data-testid="probe-indicator">{sys.state.indicator}</span>
      <button
        type="button"
        data-testid="probe-open"
        onClick={sys.openDrawer}
      >
        Open
      </button>
    </div>
  );
}

describe("SystemStatusProvider & resolveSystemIndicator", () => {
  test("prioritizes offline > incident > degraded > syncing > synced", () => {
    expect(
      resolveSystemIndicator({
        connectivity: "offline",
        syncState: "syncing",
        incidentCount: 2,
      }),
    ).toBe("offline");
    expect(
      resolveSystemIndicator({
        connectivity: "online",
        syncState: "synced",
        incidentCount: 1,
      }),
    ).toBe("incident");
    expect(
      resolveSystemIndicator({
        connectivity: "degraded",
        syncState: "synced",
        incidentCount: 0,
      }),
    ).toBe("degraded");
    expect(
      resolveSystemIndicator({
        connectivity: "online",
        syncState: "syncing",
        incidentCount: 0,
      }),
    ).toBe("syncing");
    expect(
      resolveSystemIndicator({
        connectivity: "online",
        syncState: "synced",
        incidentCount: 0,
      }),
    ).toBe("synced");
  });

  test("opens diagnostic drawer from consumer and reflects offline runtime state", () => {
    const i18n = createAppI18n("fr");
    const runtime = createBrowserClientRuntime(false);

    render(
      <I18nextProvider i18n={i18n}>
        <SystemStatusProvider runtime={runtime}>
          <ProbeConsumer />
        </SystemStatusProvider>
      </I18nextProvider>,
    );

    expect(screen.getByTestId("probe-indicator").textContent).toBe("offline");
    fireEvent.click(screen.getByTestId("probe-open"));
    expect(screen.getByRole("dialog")).toBeTruthy();
  });
});
