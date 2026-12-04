import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { IncidentCardRow } from "./IncidentCardRow";

afterEach(() => {
  cleanup();
});

describe("IncidentCardRow", () => {
  test("renders incident card, copy button, and retry action when pending", () => {
    const i18n = createAppI18n("fr");
    const onCopy = vi.fn();
    const onRetry = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <div role="list">
          <IncidentCardRow
            item={{
              fingerprint: "fp_1111222233334444",
              traceId: "err_018bcfe5-6800-7abc-8def-112233445566",
              code: "NETWORK_TIMEOUT",
              explanation: "Délai dépassé",
              route: "/dashboard",
              occurrences: 4,
              deliveryState: "queued",
            }}
            copiedTrace={null}
            onCopy={onCopy}
            onRetry={onRetry}
          />
        </div>
      </I18nextProvider>,
    );

    fireEvent.click(screen.getByTestId("copy-trace-fp_1111222233334444"));
    expect(onCopy).toHaveBeenCalledWith(
      "err_018bcfe5-6800-7abc-8def-112233445566",
    );
    fireEvent.click(screen.getByTestId("retry-incident-fp_1111222233334444"));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
