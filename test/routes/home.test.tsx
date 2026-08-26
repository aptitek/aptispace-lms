import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router";
import { I18nextProvider } from "react-i18next";
import i18n from "~/i18n/i18n.config";
import { ThemeProvider } from "~/context/ThemeContext";
import { StatusCenterProvider } from "~/context/StatusCenterContext";
import Home, { loader } from "~/routes/home";
import type { AuthSession } from "~/lib/auth.server";

describe("Home Route & Landing Page Behavior", () => {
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

  const renderHome = (loaderData: {
    session: AuthSession | null;
    error: string | null;
    isDev: boolean;
    devPersonas: {
      key: string;
      name: string;
      description: string;
      role: string;
      iconType: "admin" | "student";
    }[];
  }) => {
    return render(
      <MemoryRouter>
        <I18nextProvider i18n={i18n}>
          <ThemeProvider>
            <StatusCenterProvider>
              <Home loaderData={loaderData} params={{}} matches={[] as any} />
            </StatusCenterProvider>
          </ThemeProvider>
        </I18nextProvider>
      </MemoryRouter>,
    );
  };

  it("renders the login / welcome screen when logged out", () => {
    renderHome({
      session: null,
      error: null,
      isDev: true,
      devPersonas: [
        {
          key: "admin",
          name: "Aptitek (Administrator)",
          description: "Full platform access",
          role: "ADMIN",
          iconType: "admin",
        },
      ],
    });

    // Should display login UI and dev personas
    expect(screen.getByText(/Sign in with GitHub/i)).toBeInTheDocument();
    expect(screen.getByText("ALPHA")).toBeInTheDocument();
    expect(screen.getByText(/Aptitek \(Administrator\)/i)).toBeInTheDocument();
  });

  it("does NOT render persona buttons when in production mode", () => {
    renderHome({
      session: null,
      error: null,
      isDev: false,
      devPersonas: [],
    });

    expect(screen.getByText(/Sign in with GitHub/i)).toBeInTheDocument();
    expect(screen.queryByText(/OR INSTANT PERSONAS/i)).not.toBeInTheDocument();
  });

  it("renders MainLayout with TopBar and centered OnboardingCard when logged in", () => {
    const mockSession: AuthSession = {
      userId: "usr-student-1",
      displayName: "Elena Rostova",
      email: "elena@aptispace.edu",
      role: "student",
      isImpersonating: false,
      expiresAt: Date.now() + 100000,
    };

    renderHome({
      session: mockSession,
      error: null,
      isDev: false,
      devPersonas: [],
    });

    // Should display MainLayout TopBar
    expect(screen.getByTestId("top-bar")).toBeInTheDocument();
    expect(screen.getByTestId("topbar-language-toggle")).toBeInTheDocument();
    expect(screen.getByTestId("topbar-theme-toggle")).toBeInTheDocument();
    expect(screen.getByTestId("topbar-user-section")).toBeInTheDocument();
    expect(screen.getByTestId("topbar-logout-btn")).toBeInTheDocument();

    // Main area should display the Onboarding ID-1 card
    expect(screen.getByTestId("onboarding-card-section")).toBeInTheDocument();
    expect(screen.getByTestId("onboarding-id1-card")).toBeInTheDocument();
    expect(screen.getAllByText("Elena Rostova").length).toBeGreaterThanOrEqual(
      1,
    );

    // Login prompt should not be displayed
    expect(screen.queryByText(/Sign in with GitHub/i)).not.toBeInTheDocument();
  });

  it("loader generates dev personas only in dev mode", async () => {
    const devRequest = new Request("https://aptispace.edu/");
    const devResult = await loader({
      request: devRequest,
      context: {
        cloudflare: {
          env: {
            ENVIRONMENT: "development",
          },
        },
      },
      params: {},
    } as any);

    expect(devResult.isDev).toBe(true);
    expect(devResult.devPersonas.length).toBeGreaterThan(0);

    const prodRequest = new Request("https://aptispace.edu/");
    const prodResult = await loader({
      request: prodRequest,
      context: {
        cloudflare: {
          env: {
            ENVIRONMENT: "production",
          },
        },
      },
      params: {},
    } as any);

    expect(prodResult.isDev).toBe(false);
    expect(prodResult.devPersonas).toEqual([]);
  });
});
