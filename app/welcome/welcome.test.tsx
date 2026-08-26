import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router";
import { Welcome, type DevPersonaInfo, type WelcomeProps } from "./welcome";
import i18n from "~/i18n/i18n.config";
import { I18nextProvider } from "react-i18next";
import { ThemeProvider } from "~/context/ThemeContext";
import { StatusCenterProvider } from "~/context/StatusCenterContext";
import type { AuthSession } from "~/lib/auth.server";

const MOCK_TEST_PERSONAS: DevPersonaInfo[] = [
  {
    key: "admin",
    name: "Aptitek (Administrator)",
    description: "Full platform access & edge configuration",
    role: "ADMIN",
    iconType: "admin",
  },
  {
    key: "student",
    name: "Elena Rostova",
    description: "Edge Architect Track • AptiSpace Academy",
    role: "STUDENT",
    iconType: "student",
  },
];

describe("Welcome Screen Component", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("en");
    HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue({
      save: vi.fn(),
      restore: vi.fn(),
      scale: vi.fn(),
      translate: vi.fn(),
      rotate: vi.fn(),
      beginPath: vi.fn(),
      moveTo: vi.fn(),
      quadraticCurveTo: vi.fn(),
      closePath: vi.fn(),
      fill: vi.fn(),
      arc: vi.fn(),
      clearRect: vi.fn(),
    });
  });

  const renderWelcome = (props?: WelcomeProps) => {
    return render(
      <MemoryRouter>
        <I18nextProvider i18n={i18n}>
          <ThemeProvider>
            <StatusCenterProvider>
              <Welcome {...props} />
            </StatusCenterProvider>
          </ThemeProvider>
        </I18nextProvider>
      </MemoryRouter>,
    );
  };

  it("renders AptiSpace brand logo, Alpha ribbon, and TopBarActions controls", () => {
    renderWelcome();

    expect(screen.getByAltText(/AptiSpace/i)).toBeInTheDocument();
    expect(screen.getByText("ALPHA")).toBeInTheDocument();
    expect(
      screen.getByTestId("topbar-status-center-trigger"),
    ).toBeInTheDocument();
    expect(screen.getByTestId("topbar-language-toggle")).toBeInTheDocument();
  });

  it("does NOT render dev personas when isDev is false or personas are empty (production safety)", () => {
    renderWelcome({ isDev: false, devPersonas: [] });

    expect(screen.queryByText(/OR INSTANT PERSONAS/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Aptitek \(Administrator\)/i),
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/Elena Rostova/i)).not.toBeInTheDocument();
  });

  it("renders GitHub sign in button and instant personas when in dev mode", () => {
    renderWelcome({ isDev: true, devPersonas: MOCK_TEST_PERSONAS });

    expect(screen.getByText(/Sign in with GitHub/i)).toBeInTheDocument();
    expect(screen.getByText(/Aptitek \(Administrator\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Elena Rostova/i)).toBeInTheDocument();
    expect(screen.getByText("ADMIN")).toBeInTheDocument();
    expect(screen.getByText("STUDENT")).toBeInTheDocument();
  });

  it("renders persona submit buttons targeting dev-login route", () => {
    renderWelcome({ isDev: true, devPersonas: MOCK_TEST_PERSONAS });

    const adminBtn = screen.getByLabelText(/Log in as Admin/i);
    expect(adminBtn).toBeInTheDocument();
    expect(adminBtn).toHaveAttribute("type", "submit");
    const form = adminBtn.closest("form");
    expect(form?.getAttribute("action")).toContain(
      "/auth/dev-login?personaKey=admin",
    );
  });

  it("renders properly in French when language is switched", async () => {
    await i18n.changeLanguage("fr");
    renderWelcome({ isDev: true, devPersonas: MOCK_TEST_PERSONAS });

    expect(screen.getByText(/Se connecter avec GitHub/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Connexion Admin/i)).toBeInTheDocument();
  });

  it("renders authenticated session view with sign out button", () => {
    const mockSession: AuthSession = {
      userId: "usr-admin-1",
      displayName: "Commander Shepard",
      email: "shepard@aptispace.edu",
      role: "admin",
      isImpersonating: false,
      expiresAt: Date.now() + 100000,
    };

    renderWelcome({ session: mockSession });

    expect(screen.getByText("Commander Shepard")).toBeInTheDocument();
    expect(screen.getByText("shepard@aptispace.edu")).toBeInTheDocument();
    expect(screen.getByText(/Sign Out/i)).toBeInTheDocument();
  });
});
