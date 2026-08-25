import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { Welcome } from "./welcome";
import i18n from "~/i18n/i18n.config";
import { I18nextProvider } from "react-i18next";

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

  it("renders AptiSpace brand logo and Alpha ribbon", () => {
    render(
      <I18nextProvider i18n={i18n}>
        <Welcome />
      </I18nextProvider>
    );

    expect(screen.getByAltText(/AptiSpace/i)).toBeInTheDocument();
    expect(screen.getByText("ALPHA")).toBeInTheDocument();
  });

  it("renders GitHub sign in button and instant personas in English", () => {
    render(
      <I18nextProvider i18n={i18n}>
        <Welcome />
      </I18nextProvider>
    );

    expect(screen.getByText(/Sign in with GitHub/i)).toBeInTheDocument();
    expect(screen.getByText(/Aptitek \(Administrator\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Elena Rostova/i)).toBeInTheDocument();
    expect(screen.getByText("ADMIN")).toBeInTheDocument();
    expect(screen.getByText("STUDENT")).toBeInTheDocument();
  });

  it("triggers authentication feedback on persona click", async () => {
    render(
      <I18nextProvider i18n={i18n}>
        <Welcome />
      </I18nextProvider>
    );

    const adminBtn = screen.getByLabelText(/Log in as Admin/i);
    fireEvent.click(adminBtn);
    expect(adminBtn).toBeDisabled();
  });

  it("renders properly in French when language is switched", async () => {
    await i18n.changeLanguage("fr");
    render(
      <I18nextProvider i18n={i18n}>
        <Welcome />
      </I18nextProvider>
    );

    expect(screen.getByText(/Se connecter avec GitHub/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Connexion Admin/i)).toBeInTheDocument();
  });
});
