import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { Badge } from "./Badge";

describe("Badge Atom Component", () => {
  it("renders with default props", () => {
    render(<Badge>Verified</Badge>);
    const badge = screen.getByTestId("badge");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent("Verified");
  });

  it("renders with standard variants and tones", () => {
    render(
      <Badge
        variant="scifi"
        tone="cyan"
        showDot
        pulseDot
        data-testid="scifi-badge"
      >
        STUDENT ID
      </Badge>,
    );
    const badge = screen.getByTestId("scifi-badge");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveAttribute("data-variant", "scifi");
    expect(badge).toHaveAttribute("data-tone", "cyan");
    expect(screen.getByTestId("badge-dot")).toHaveClass("animate-pulse");
  });

  it("renders with shapes including pill, square, and squircle", () => {
    const { unmount } = render(
      <Badge shape="pill" tone="gold" data-testid="pill-badge">
        2026-2027
      </Badge>,
    );
    expect(screen.getByTestId("pill-badge")).toHaveTextContent("2026-2027");
    unmount();

    render(
      <Badge shape="squircle" tone="violet" data-testid="squircle-badge">
        SQUIRCLE
      </Badge>,
    );
    expect(screen.getByTestId("squircle-badge")).toHaveTextContent("SQUIRCLE");
  });

  it("renders with link and image capabilities", () => {
    render(
      <Badge
        href="https://aptitek.io"
        target="_blank"
        imageSrc="/aptitek-logo.svg"
        imageAlt="Aptitek Logo"
        imagePosition="right"
        data-testid="link-badge"
      >
        Crafted by
      </Badge>,
    );

    const link = screen.getByRole("link");
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "https://aptitek.io");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");

    const img = screen.getByAltText("Aptitek Logo");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/aptitek-logo.svg");
  });

  it("renders image in left position", () => {
    render(
      <Badge
        imageSrc="/icon.svg"
        imageAlt="Left Icon"
        imagePosition="left"
        data-testid="left-img-badge"
      >
        Badge Text
      </Badge>,
    );

    const img = screen.getByAltText("Left Icon");
    expect(img).toBeInTheDocument();
  });
});
