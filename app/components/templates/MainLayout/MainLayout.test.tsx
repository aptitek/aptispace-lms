import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { MemoryRouter } from "react-router";
import { I18nextProvider } from "react-i18next";
import i18n from "~/i18n/i18n.config";
import { ThemeProvider } from "~/context/ThemeContext";
import { StatusCenterProvider } from "~/context/StatusCenterContext";
import { MainLayout } from "./MainLayout";

describe("MainLayout Template", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("en");
  });

  const renderLayout = (children?: React.ReactNode) => {
    return render(
      <MemoryRouter>
        <I18nextProvider i18n={i18n}>
          <ThemeProvider>
            <StatusCenterProvider>
              <MainLayout>{children}</MainLayout>
            </StatusCenterProvider>
          </ThemeProvider>
        </I18nextProvider>
      </MemoryRouter>,
    );
  };

  it("renders the top bar and main container", () => {
    renderLayout();
    expect(screen.getByTestId("top-bar")).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it("renders children when provided", () => {
    renderLayout(<div data-testid="test-content">Sample Content</div>);
    expect(screen.getByTestId("test-content")).toBeInTheDocument();
  });

  it("renders with nothing in the middle by default", () => {
    renderLayout();
    const mainElement = screen.getByRole("main");
    expect(mainElement).toBeEmptyDOMElement();
  });
});
