import { render, screen, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import i18n from "~/i18n/i18n.config";
import { CardAvatar } from "./CardAvatar";

describe("CardAvatar (Photo Placeholder & Biometric Portrait Atom)", () => {
  it("renders an img element when src is provided", () => {
    render(<CardAvatar src="https://example.com/avatar.jpg" alt="Student Portrait" />);
    const img = screen.getByRole("img", { name: /student portrait/i });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "https://example.com/avatar.jpg");
  });

  it("renders a biometric placeholder with face outline markers when no src is provided", async () => {
    await act(async () => {
      await i18n.changeLanguage("en");
    });
    render(<CardAvatar />);
    const placeholder = screen.getByRole("img", { name: /student biometric photograph/i });
    expect(placeholder).toBeInTheDocument();
    expect(placeholder.querySelector("svg")).toBeInTheDocument();
  });

  it("supports ghost/secondary image mode for anti-counterfeit security portrait", () => {
    const { container } = render(
      <CardAvatar src="https://example.com/avatar.jpg" alt="Ghost Portrait" isGhost />,
    );
    const avatarContainer = container.firstChild as HTMLElement;
    expect(avatarContainer.className).toContain("opacity-35");
    expect(avatarContainer.className).toContain("grayscale");
  });

  it("applies biometric framing corners and aspect ratio", () => {
    const { container } = render(<CardAvatar size="md" hasFramingGuides />);
    const avatar = container.querySelector('[data-testid="biometric-guides"]');
    expect(avatar).toBeInTheDocument();
  });

  it("accepts custom className and size props", () => {
    const { container } = render(<CardAvatar size="lg" className="custom-shadow" />);
    const root = container.firstChild as HTMLElement;
    expect(root.className).toContain("custom-shadow");
  });
});
