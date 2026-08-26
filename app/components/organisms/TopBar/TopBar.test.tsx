import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { MemoryRouter } from "react-router";
import { I18nextProvider } from "react-i18next";
import i18n from "~/i18n/i18n.config";
import { ThemeProvider } from "~/context/ThemeContext";
import { StatusCenterProvider } from "~/context/StatusCenterContext";
import { TopBar } from "./TopBar";
import type { AuthSession } from "~/lib/auth.server";

describe("TopBar Organism", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("en");
  });

  const renderTopBar = (session?: AuthSession | null) => {
    return render(
      <MemoryRouter>
        <I18nextProvider i18n={i18n}>
          <ThemeProvider>
            <StatusCenterProvider>
              <TopBar session={session} />
            </StatusCenterProvider>
          </ThemeProvider>
        </I18nextProvider>
      </MemoryRouter>,
    );
  };

  it("renders the top bar header container", () => {
    renderTopBar();
    expect(screen.getByTestId("top-bar")).toBeInTheDocument();
  });

  it("renders the logo on the left linking to home", () => {
    renderTopBar();
    const logoImg = screen.getByAltText("Aptispace LMS");
    expect(logoImg).toBeInTheDocument();
    expect(logoImg).toHaveAttribute("src", "/aptispace-logo.svg");

    const logoLink = logoImg.closest("a");
    expect(logoLink).toBeInTheDocument();
    expect(logoLink).toHaveAttribute("href", "/");
  });

  it("renders status center, language and solarized theme toggles on the right", () => {
    renderTopBar();
    expect(
      screen.getByTestId("topbar-status-center-trigger"),
    ).toBeInTheDocument();
    expect(screen.getByTestId("topbar-language-toggle")).toBeInTheDocument();
    expect(screen.getByTestId("topbar-theme-toggle")).toBeInTheDocument();
    expect(screen.queryByTestId("topbar-user-section")).not.toBeInTheDocument();
  });

  it("renders user badge and logout button when session is provided", () => {
    const mockSession: AuthSession = {
      userId: "usr-admin-1",
      displayName: "Aptitek",
      email: "admin@aptispace.edu",
      role: "admin",
      isImpersonating: false,
      expiresAt: Date.now() + 100000,
    };

    renderTopBar(mockSession);
    expect(screen.getByTestId("topbar-user-section")).toBeInTheDocument();
    expect(screen.getByText("Aptitek")).toBeInTheDocument();
    expect(screen.getByTestId("topbar-logout-btn")).toBeInTheDocument();
  });
});
