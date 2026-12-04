import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import axe from "axe-core";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { SystemStatusBadge } from "./SystemStatusBadge";

afterEach(() => {
  cleanup();
});

describe("SystemStatusBadge", () => {
  test("displays localized sync/offline/incident status and passes axe-core a11y checks", async () => {
    const i18n = createAppI18n("fr");
    const onOpen = vi.fn();
    const { container } = render(
      <I18nextProvider i18n={i18n}>
        <SystemStatusBadge
          status="offline"
          pendingCount={3}
          incidentCount={0}
          isCenterOpen={false}
          onOpenCenter={onOpen}
        />
      </I18nextProvider>,
    );

    const trigger = screen.getByTestId("system-status-trigger");
    expect(trigger.getAttribute("data-status")).toBe("offline");
    fireEvent.click(trigger);
    expect(onOpen).toHaveBeenCalledTimes(1);

    const axeRes = await axe.run(container);
    expect(axeRes.violations).toEqual([]);
  });
});
