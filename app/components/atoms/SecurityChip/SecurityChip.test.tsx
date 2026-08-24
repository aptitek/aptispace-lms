import { render, screen, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import i18n from "~/i18n/i18n.config";
import { SecurityChip } from "./SecurityChip";

describe("SecurityChip (ISO 7816 Smart Card Contact Chip Atom)", () => {
  it("renders a smart card chip element with role='img' and accessible label", async () => {
    await act(async () => {
      await i18n.changeLanguage("en");
    });
    render(<SecurityChip />);
    const chip = screen.getByRole("img", { name: /EMV \/ ISO 7816 Security Microchip/i });
    expect(chip).toBeInTheDocument();
  });

  it("renders with 8-pin contact layout by default and supports 6-pin layout", () => {
    const { container: container8 } = render(<SecurityChip pinCount={8} />);
    expect(container8.querySelector('[data-testid="chip-contacts-8"]')).toBeInTheDocument();

    const { container: container6 } = render(<SecurityChip pinCount={6} />);
    expect(container6.querySelector('[data-testid="chip-contacts-6"]')).toBeInTheDocument();
  });

  it("supports different metallic finishes (gold, silver, bronze)", () => {
    const { container: gold } = render(<SecurityChip finish="gold" />);
    expect(gold.querySelector('[data-finish="gold"]')).toBeInTheDocument();

    const { container: silver } = render(<SecurityChip finish="silver" />);
    expect(silver.querySelector('[data-finish="silver"]')).toBeInTheDocument();
  });

  it("supports size variants and custom classes", () => {
    const { container } = render(<SecurityChip size="lg" className="custom-chip-pos" />);
    const root = container.firstChild as HTMLElement;
    expect(root.className).toContain("custom-chip-pos");
    expect(root.className).toContain("w-14");
  });
});
