import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FlipCard } from "./FlipCard";

// Mock i18next
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        "card.recto": "Front (Recto)",
        "card.verso": "Back (Verso)",
        "card.flipCard": "Flip card",
      };
      return translations[key] || key;
    },
  }),
}));

describe("FlipCard Component (React 19 Native)", () => {
  it("renders front and back elements via props", () => {
    render(
      <FlipCard
        trigger="controlled"
        front={<div>Front Content</div>}
        back={<div>Back Content</div>}
      />
    );

    expect(screen.getByText("Front Content")).toBeInTheDocument();
    expect(screen.getByText("Back Content")).toBeInTheDocument();

    const root = screen.getByTestId("flip-card");
    expect(root).toHaveAttribute("data-flipped", "false");
    expect(root).toHaveAttribute("data-direction", "horizontal");
    expect(root).toHaveAttribute("role", "region");
  });

  it("renders front and back elements passed as children array", () => {
    render(
      <FlipCard isFlipped={true}>
        <div>Child Front</div>
        <div>Child Back</div>
      </FlipCard>
    );

    expect(screen.getByText("Child Front")).toBeInTheDocument();
    expect(screen.getByText("Child Back")).toBeInTheDocument();

    const root = screen.getByTestId("flip-card");
    expect(root).toHaveAttribute("data-flipped", "true");
  });

  it("applies horizontal rotation transform classes when flipped", () => {
    const { rerender } = render(
      <FlipCard
        isFlipped={false}
        direction="horizontal"
        front={<div>Front</div>}
        back={<div>Back</div>}
      />
    );

    const flipper = screen.getByTestId("flip-card-flipper");
    expect(flipper.className).toContain("flip-card__flipper--unflipped-h");

    rerender(
      <FlipCard
        isFlipped={true}
        direction="horizontal"
        front={<div>Front</div>}
        back={<div>Back</div>}
      />
    );

    expect(flipper.className).toContain("flip-card__flipper--flipped-h");
  });

  it("applies vertical rotation transform classes when direction is vertical", () => {
    const { rerender } = render(
      <FlipCard
        isFlipped={false}
        direction="vertical"
        front={<div>Front</div>}
        back={<div>Back</div>}
      />
    );

    const flipper = screen.getByTestId("flip-card-flipper");
    expect(flipper.className).toContain("flip-card__flipper--unflipped-v");

    rerender(
      <FlipCard
        isFlipped={true}
        direction="vertical"
        front={<div>Front</div>}
        back={<div>Back</div>}
      />
    );

    expect(flipper.className).toContain("flip-card__flipper--flipped-v");
  });

  it("handles interactive click trigger and fires onFlip callback", async () => {
    const user = userEvent.setup();
    const handleFlip = vi.fn();

    render(
      <FlipCard
        trigger="click"
        onFlip={handleFlip}
        front={<div>Interactive Front</div>}
        back={<div>Interactive Back</div>}
      />
    );

    const root = screen.getByTestId("flip-card");
    expect(root).toHaveAttribute("role", "button");
    expect(root).toHaveAttribute("tabindex", "0");
    expect(root).toHaveAttribute("aria-expanded", "false");

    await user.click(root);

    expect(handleFlip).toHaveBeenCalledWith(true);
    expect(root).toHaveAttribute("aria-expanded", "true");
    expect(root).toHaveAttribute("data-flipped", "true");

    await user.click(root);
    expect(handleFlip).toHaveBeenCalledWith(false);
    expect(root).toHaveAttribute("aria-expanded", "false");
  });

  it("supports keyboard navigation with Enter and Space keys when trigger is click", () => {
    const handleFlip = vi.fn();

    render(
      <FlipCard
        trigger="click"
        onFlip={handleFlip}
        front={<div>Keyboard Front</div>}
        back={<div>Keyboard Back</div>}
      />
    );

    const root = screen.getByTestId("flip-card");

    fireEvent.keyDown(root, { key: "Enter" });
    expect(handleFlip).toHaveBeenCalledWith(true);

    fireEvent.keyDown(root, { key: " " });
    expect(handleFlip).toHaveBeenCalledWith(false);
  });

  it("applies custom class names", () => {
    render(
      <FlipCard
        className="custom-flip-container"
        flipperClassName="custom-flipper"
        frontClassName="custom-front"
        backClassName="custom-back"
        front={<div>Styled Front</div>}
        back={<div>Styled Back</div>}
      />
    );

    const root = screen.getByTestId("flip-card");
    expect(root.className).toContain("custom-flip-container");
    expect(root.className).toContain("flip-card");

    const flipper = screen.getByTestId("flip-card-flipper");
    expect(flipper.className).toContain("custom-flipper");

    const front = screen.getByTestId("flip-card-front");
    expect(front.className).toContain("custom-front");

    const back = screen.getByTestId("flip-card-back");
    expect(back.className).toContain("custom-back");
  });
});
