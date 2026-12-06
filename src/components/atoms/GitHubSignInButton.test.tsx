import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { GitHubSignInButton } from "./GitHubSignInButton";

afterEach(() => {
  cleanup();
});

describe("GitHubSignInButton", () => {
  test("renders reapti FancyBorder, GitHub Icon atom, and localized CTA", () => {
    const i18n = createAppI18n("en");
    const onClick = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <GitHubSignInButton onClick={onClick} />
      </I18nextProvider>,
    );

    expect(screen.getByTestId("github-signin-fancy-border")).toBeTruthy();
    expect(
      screen.getByTestId("github-signin-icon").getAttribute("data-icon"),
    ).toBe("github");
    const btn = screen.getByTestId("github-signin-btn");
    expect(btn.textContent).toContain("Continue with GitHub");

    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test("disables FancyBorder and button when offline", () => {
    const i18n = createAppI18n("fr");
    const onClick = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <GitHubSignInButton disabled={true} onClick={onClick} />
      </I18nextProvider>,
    );

    expect(screen.queryByTestId("github-signin-fancy-border")).toBeNull();
    const btn = screen.getByTestId("github-signin-btn");
    expect(btn.hasAttribute("disabled")).toBe(true);
    expect(btn.textContent).toContain("Continuer avec GitHub");
  });
});
