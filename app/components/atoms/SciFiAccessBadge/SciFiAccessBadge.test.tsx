import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { SciFiAccessBadge } from "./SciFiAccessBadge";

describe("SciFiAccessBadge", () => {
  it("renders children content with default variant and size", () => {
    render(<SciFiAccessBadge>SEC-LVL-04</SciFiAccessBadge>);
    const badge = screen.getByTestId("scifi-access-badge");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent("SEC-LVL-04");
    expect(badge).toHaveClass("text-[var(--solarized-cyan)]");
  });

  it("renders with dot and pulses when pulseDot is enabled", () => {
    render(
      <SciFiAccessBadge showDot pulseDot variant="green">
        ONLINE
      </SciFiAccessBadge>
    );
    const dot = screen.getByTestId("scifi-badge-dot");
    expect(dot).toBeInTheDocument();
    expect(dot).toHaveClass("animate-pulse");
    expect(dot).toHaveClass("bg-[var(--solarized-green)]");
  });

  it("hides dot when showDot is false", () => {
    render(
      <SciFiAccessBadge showDot={false}>
        OFFLINE
      </SciFiAccessBadge>
    );
    expect(screen.queryByTestId("scifi-badge-dot")).not.toBeInTheDocument();
  });

  it("supports custom sizes and custom class", () => {
    render(
      <SciFiAccessBadge size="xs" className="custom-scifi-badge">
        MINIMAL
      </SciFiAccessBadge>
    );
    const badge = screen.getByTestId("scifi-access-badge");
    expect(badge).toHaveClass("text-[10px]");
    expect(badge).toHaveClass("custom-scifi-badge");
  });
});
