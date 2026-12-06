import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { LandingAuthCard } from "./LandingAuthCard";

afterEach(() => {
  cleanup();
});

describe("LandingAuthCard", () => {
  test("renders glassmorphism card with animated BlackHole, AptiSpace logo, heading, and GitHub CTA", () => {
    const i18n = createAppI18n("en");
    const onGitHubSignIn = vi.fn();

    render(
      <I18nextProvider i18n={i18n}>
        <LandingAuthCard isOffline={false} onGitHubSignIn={onGitHubSignIn} />
      </I18nextProvider>,
    );

    const card = screen.getByTestId("login-card");
    expect(card.className).toContain("landing-glass-card");
    expect(screen.getByTestId("landing-blackhole")).toBeTruthy();
    expect(screen.getByTestId("landing-card-wordmark").textContent).toBe(
      "AptiSpace",
    );
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
      "Welcome to AptiSpace",
    );

    fireEvent.click(screen.getByTestId("login-submit-btn"));
    expect(onGitHubSignIn).toHaveBeenCalledTimes(1);
  });

  test("disables GitHub sign-in and shows offline banner when offline", () => {
    const i18n = createAppI18n("fr");
    render(
      <I18nextProvider i18n={i18n}>
        <LandingAuthCard
          isOffline={true}
          errorMessage="Erreur réseau"
          errorTraceId="trace-123"
        />
      </I18nextProvider>,
    );

    expect(screen.getByTestId("login-offline-banner")).toBeTruthy();
    expect(screen.getByTestId("login-error-alert").textContent).toContain(
      "trace-123",
    );
    expect(
      screen.getByTestId("login-submit-btn").hasAttribute("disabled"),
    ).toBe(true);
  });
});
