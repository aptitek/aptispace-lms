import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HoloCard } from "./HoloCard";
import { FlipCard } from "~/components/atoms/FlipCard/FlipCard";

// Mock i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("HoloCard Component", () => {
  it("renders card content and holographic layers by default", () => {
    render(
      <HoloCard>
        <div>Holographic Card Body</div>
      </HoloCard>
    );

    expect(screen.getByText("Holographic Card Body")).toBeInTheDocument();
    expect(screen.getByTestId("holo-card-spotlight")).toBeInTheDocument();
    expect(screen.getByTestId("holo-card-refraction")).toBeInTheDocument();
    expect(screen.getByTestId("holo-card-glare")).toBeInTheDocument();
  });

  it("allows toggling optical layers via props", () => {
    render(
      <HoloCard
        showSpotlight={false}
        showRefraction={false}
        showGlare={false}
      >
        <div>Clean Holographic Card</div>
      </HoloCard>
    );

    expect(screen.getByText("Clean Holographic Card")).toBeInTheDocument();
    expect(screen.queryByTestId("holo-card-spotlight")).not.toBeInTheDocument();
    expect(screen.queryByTestId("holo-card-refraction")).not.toBeInTheDocument();
    expect(screen.queryByTestId("holo-card-glare")).not.toBeInTheDocument();
  });

  it("enables 3D tilt tracking and handles pointer enter and leave", () => {
    render(
      <HoloCard tilt={true}>
        <div>Tilt Card</div>
      </HoloCard>
    );

    const root = screen.getByTestId("holo-card");
    const tiltWrapper = screen.getByTestId("holo-card-tilt");

    expect(tiltWrapper.className).toContain("holo-tilt__card--resetting");

    fireEvent.pointerEnter(root);
    expect(tiltWrapper.className).toContain("holo-tilt__card--tilting");

    fireEvent.pointerLeave(root);
    expect(tiltWrapper.className).toContain("holo-tilt__card--resetting");
  });

  it("applies custom class names and aria label", () => {
    render(
      <HoloCard
        className="custom-holo-container"
        contentClassName="custom-holo-content"
        aria-label="Student ID Holo Card"
      >
        <div>Content</div>
      </HoloCard>
    );

    const root = screen.getByTestId("holo-card");
    expect(root.className).toContain("custom-holo-container");
    expect(root).toHaveAttribute("aria-label", "Student ID Holo Card");
    expect(root).toHaveAttribute("role", "region");
  });

  it("integrates seamlessly inside FlipCard faces without breaking", () => {
    render(
      <FlipCard
        isFlipped={false}
        front={
          <HoloCard data-testid="front-holo">
            <div>Front Holo Content</div>
          </HoloCard>
        }
        back={
          <HoloCard data-testid="back-holo">
            <div>Back Holo Content</div>
          </HoloCard>
        }
      />
    );

    expect(screen.getByText("Front Holo Content")).toBeInTheDocument();
    expect(screen.getByText("Back Holo Content")).toBeInTheDocument();
    expect(screen.getByTestId("front-holo")).toBeInTheDocument();
    expect(screen.getByTestId("back-holo")).toBeInTheDocument();
  });
});
