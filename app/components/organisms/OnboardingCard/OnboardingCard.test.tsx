import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { I18nextProvider } from "react-i18next";
import i18n from "~/i18n/i18n.config";
import { OnboardingCard } from "./OnboardingCard";
import type { AuthSession } from "~/lib/auth.server";

describe("OnboardingCard Component", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("en");
  });

  const renderOnboardingCard = (props = {}) => {
    return render(
      <I18nextProvider i18n={i18n}>
        <OnboardingCard {...props} />
      </I18nextProvider>
    );
  };

  it("renders the onboarding card section and ID-1 card container", () => {
    renderOnboardingCard();

    expect(screen.getByTestId("onboarding-card-section")).toBeInTheDocument();
    expect(screen.getByTestId("onboarding-id1-card")).toBeInTheDocument();
  });

  it("configures 180 degree rotation with chip on the right", () => {
    renderOnboardingCard();

    const card = screen.getByTestId("onboarding-id1-card");
    expect(card).toHaveAttribute("data-rotation", "180");
    expect(card).toHaveAttribute("data-chip-side", "right");
    expect(card).toHaveAttribute("data-variant", "glass");

    const chipSlot = screen.getByTestId("chip-slot-container");
    expect(chipSlot).toBeInTheDocument();
    expect(chipSlot.className).toContain("right-");
  });

  it("renders NFC resonant antenna circuit", () => {
    renderOnboardingCard();

    const nfc = screen.getByTestId("card-nfc-circuit");
    expect(nfc).toBeInTheDocument();
    expect(nfc).toHaveAttribute("data-variant", "copper");
    expect(nfc).toHaveAttribute("data-chip-side", "right");
  });

  it("renders the school logo and institution badge on top", () => {
    renderOnboardingCard({
      schoolName: "APTISPACE ACADEMY",
    });

    expect(screen.getByText("APTISPACE ACADEMY")).toBeInTheDocument();
  });

  it("renders the biometric avatar on the left with framing guides", () => {
    renderOnboardingCard({
      studentName: "Alexandre Martin",
    });

    expect(screen.getByTestId("biometric-guides")).toBeInTheDocument();
    expect(screen.getByText("MARTIN")).toBeInTheDocument();
    expect(screen.getByText("Alexandre")).toBeInTheDocument();
  });

  it("renders the ICAO TD1 MRZ area at the bottom", () => {
    renderOnboardingCard();

    const mrzContainer = screen.getByTestId("td1-mrz-slot-container");
    expect(mrzContainer).toBeInTheDocument();
    expect(screen.getByRole("region", { name: /Machine Readable Zone/i })).toBeInTheDocument();
  });

  it("uses authenticated session name and role when provided", () => {
    const mockSession: AuthSession = {
      userId: "usr-123",
      displayName: "Elena Rostova",
      email: "elena@aptispace.edu",
      role: "student",
      isImpersonating: false,
      expiresAt: Date.now() + 100000,
    };

    renderOnboardingCard({ session: mockSession });

    expect(screen.getByText("ROSTOVA")).toBeInTheDocument();
    expect(screen.getByText("Elena")).toBeInTheDocument();
  });
});
