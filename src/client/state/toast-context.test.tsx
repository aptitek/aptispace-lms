import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test } from "vitest";
import { createAppI18n } from "../i18n/instance";
import { ToastProvider, useToast } from "./toast-context";

afterEach(() => {
  cleanup();
});

function ToastTriggerHarness() {
  const { pushToast } = useToast();
  return (
    <button
      type="button"
      data-testid="trigger-toast-btn"
      onClick={() =>
        pushToast({
          id: "theme",
          message: "Dark mode enabled",
          severity: "info",
        })
      }
    >
      Trigger
    </button>
  );
}

describe("ToastProvider & useToast", () => {
  test("pushes and dismisses accessible AlertSnackbar toasts", () => {
    const i18n = createAppI18n("en");
    render(
      <I18nextProvider i18n={i18n}>
        <ToastProvider>
          <ToastTriggerHarness />
        </ToastProvider>
      </I18nextProvider>,
    );

    expect(screen.queryByTestId("app-toast-snackbar")).toBeNull();
    fireEvent.click(screen.getByTestId("trigger-toast-btn"));

    const snackbar = screen.getByTestId("app-toast-snackbar");
    expect(snackbar.textContent).toContain("Dark mode enabled");

    fireEvent.click(screen.getByTestId("app-toast-snackbar-dismiss-theme"));
    expect(screen.queryByTestId("app-toast-snackbar")).toBeNull();
  });
});
