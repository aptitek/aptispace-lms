import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { DevLoginActions } from "./DevLoginActions";

afterEach(() => {
  cleanup();
});

describe("DevLoginActions", () => {
  test("triggers Aptitek Dev Account and New Teacher callbacks", () => {
    const i18n = createAppI18n("en");
    const onDevAptitekSignIn = vi.fn();
    const onNewTeacherOnboarding = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <DevLoginActions
          onDevAptitekSignIn={onDevAptitekSignIn}
          onNewTeacherOnboarding={onNewTeacherOnboarding}
        />
      </I18nextProvider>,
    );

    fireEvent.click(screen.getByTestId("dev-aptitek-login-btn"));
    expect(onDevAptitekSignIn).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByTestId("dev-new-teacher-btn"));
    expect(onNewTeacherOnboarding).toHaveBeenCalledTimes(1);
  });
});
