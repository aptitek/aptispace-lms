import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import React, { createRef } from "react";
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
        material="solid"
        color="secondary"
        showDot
        pulseDot
        data-testid="solid-badge"
      >
        STUDENT ID
      </Badge>,
    );
    const badge = screen.getByTestId("solid-badge");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveAttribute("data-material", "solid");
    expect(badge).toHaveAttribute("data-color", "secondary");
    expect(screen.getByTestId("badge-dot")).toHaveClass("animate-pulse");
  });

  it("renders with shapes including pill, square, and squircle", () => {
    const { unmount } = render(
      <Badge shape="pill" color="warning" data-testid="pill-badge">
        2026-2027
      </Badge>,
    );
    expect(screen.getByTestId("pill-badge")).toHaveTextContent("2026-2027");
    unmount();

    render(
      <Badge shape="squircle" color="debug" data-testid="squircle-badge">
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

  it("renders icon when provided", () => {
    render(
      <Badge icon={<span data-testid="custom-icon">★</span>}>Featured</Badge>,
    );

    expect(screen.getByTestId("badge-icon")).toBeInTheDocument();
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  });

  it("renders icon by icon ID name", () => {
    const { container } = render(<Badge icon="Shield">Shield Badge</Badge>);
    expect(screen.getByTestId("badge-icon")).toBeInTheDocument();
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });

  it("supports ref forwarding for both span and anchor", () => {
    const spanRef = createRef<HTMLElement>();
    const { unmount } = render(<Badge ref={spanRef}>Span Badge</Badge>);
    expect(spanRef.current).toBeInstanceOf(HTMLSpanElement);
    unmount();

    const anchorRef = createRef<HTMLElement>();
    render(
      <Badge ref={anchorRef} href="https://example.com">
        Anchor Badge
      </Badge>,
    );
    expect(anchorRef.current).toBeInstanceOf(HTMLAnchorElement);
  });

  it("renders glass and holo variants correctly", () => {
    const { unmount } = render(
      <Badge material="glass" color="info" data-testid="glass-badge">
        Glass
      </Badge>,
    );
    expect(screen.getByTestId("glass-badge")).toHaveAttribute(
      "data-material",
      "glass",
    );
    unmount();

    render(
      <Badge material="holo" color="secondary" data-testid="holo-badge">
        Holo
      </Badge>,
    );
    expect(screen.getByTestId("holo-badge")).toHaveAttribute(
      "data-material",
      "holo",
    );
  });
});
