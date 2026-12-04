import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { DiagnosticCenterDrawer } from "./DiagnosticCenterDrawer";

afterEach(() => {
  cleanup();
});

describe("DiagnosticCenterDrawer", () => {
  test("renders accessible modal dialog, copies traceId, triggers retry, and passes axe-core", async () => {
    const i18n = createAppI18n("fr");
    const onClose = vi.fn();
    const onRetry = vi.fn();
    const onCopy = vi.fn();

    const { container } = render(
      <I18nextProvider i18n={i18n}>
        <DiagnosticCenterDrawer
          isOpen={true}
          connectivityLabel="Hors-ligne"
          pendingMutations={2}
          incidents={[
            {
              fingerprint: "fp_0123456789abcdef",
              traceId: "err_018bcfe5-6800-7abc-8def-112233445566",
              code: "NETWORK_TIMEOUT",
              explanation: "Délai dépassé",
              route: "/settings/preferences",
              occurrences: 3,
              deliveryState: "circuit_open",
            },
          ]}
          onClose={onClose}
          onRetryFlush={onRetry}
          onClearIncidents={vi.fn()}
          onCopyTraceId={onCopy}
        />
      </I18nextProvider>,
    );

    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.click(screen.getByTestId("copy-trace-fp_0123456789abcdef"));
    expect(onCopy).toHaveBeenCalledWith(
      "err_018bcfe5-6800-7abc-8def-112233445566",
    );

    fireEvent.click(screen.getByTestId("retry-incident-fp_0123456789abcdef"));
    expect(onRetry).toHaveBeenCalledTimes(1);

    const axeRes = await axe.run(container);
    expect(axeRes.violations).toEqual([]);
  });
});
