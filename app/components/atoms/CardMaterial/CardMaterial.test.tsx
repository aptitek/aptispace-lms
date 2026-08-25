import React, { createRef } from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  CardMaterial,
  type CardMaterialVariant,
  cardMaterialStyles,
} from "./CardMaterial";

describe("CardMaterial Component", () => {
  it("renders default blank material substrate with proper attributes", () => {
    render(<CardMaterial data-testid="test-material">Card Content</CardMaterial>);

    const element = screen.getByTestId("test-material");
    expect(element).toBeInTheDocument();
    expect(element).toHaveAttribute("data-variant", "blank");
    expect(element).toHaveTextContent("Card Content");
    expect(element.className).toContain("bg-[var(--solarized-base3)]");
  });

  const variants: CardMaterialVariant[] = [
    "blank",
    "chip-slot",
    "blueprint",
    "embossed",
    "matte",
    "glossy",
    "glass",
    "transparent",
  ];

  variants.forEach((variant) => {
    it(`renders variant '${variant}' with corresponding style classes`, () => {
      render(
        <CardMaterial variant={variant} data-testid={`material-${variant}`} />
      );

      const element = screen.getByTestId(`material-${variant}`);
      expect(element).toHaveAttribute("data-variant", variant);
      const theme = cardMaterialStyles[variant];
      const firstContainerClass = theme.container.split(" ")[0];
      expect(element.className).toContain(firstContainerClass);
    });
  });

  it("applies rounded corner classes based on rounded prop", () => {
    const { rerender } = render(
      <CardMaterial rounded data-testid="rounded-material" />
    );
    expect(screen.getByTestId("rounded-material").className).toContain(
      "rounded-2xl"
    );

    rerender(
      <CardMaterial
        rounded="rounded-3xl"
        data-testid="rounded-material"
      />
    );
    expect(screen.getByTestId("rounded-material").className).toContain(
      "rounded-3xl"
    );

    rerender(
      <CardMaterial
        roundedClassName="rounded-full"
        data-testid="rounded-material"
      />
    );
    expect(screen.getByTestId("rounded-material").className).toContain(
      "rounded-full"
    );
  });

  it("tracks pointer movement and sets CSS coordinates when interactivePointer is true", () => {
    render(
      <CardMaterial
        interactivePointer={true}
        data-testid="interactive-material"
      />
    );

    const element = screen.getByTestId("interactive-material");

    vi.spyOn(element, "getBoundingClientRect").mockReturnValue({
      left: 0,
      top: 0,
      width: 200,
      height: 100,
      right: 200,
      bottom: 100,
      x: 0,
      y: 0,
      toJSON: () => {},
    });

    fireEvent.pointerEnter(element);
    expect(element).toHaveAttribute("data-hovered", "true");

    fireEvent.pointerMove(element, { clientX: 150, clientY: 75 });
    expect(element.style.getPropertyValue("--sticker-pointer-x")).toBe("0.500");
    expect(element.style.getPropertyValue("--sticker-pointer-y")).toBe("0.500");

    fireEvent.pointerLeave(element);
    expect(element).toHaveAttribute("data-hovered", "false");
    expect(element.style.getPropertyValue("--sticker-pointer-x")).toBe("0");
    expect(element.style.getPropertyValue("--sticker-pointer-y")).toBe("0");
  });

  it("calls user-provided pointer event callbacks", () => {
    const handleMove = vi.fn();
    const handleEnter = vi.fn();
    const handleLeave = vi.fn();

    render(
      <CardMaterial
        onPointerMove={handleMove}
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}
        data-testid="callback-material"
      />
    );

    const element = screen.getByTestId("callback-material");

    fireEvent.pointerEnter(element);
    expect(handleEnter).toHaveBeenCalledTimes(1);

    fireEvent.pointerMove(element, { clientX: 10, clientY: 10 });
    expect(handleMove).toHaveBeenCalledTimes(1);

    fireEvent.pointerLeave(element);
    expect(handleLeave).toHaveBeenCalledTimes(1);
  });

  it("forwards ref to the underlying HTML element", () => {
    const ref = createRef<HTMLDivElement>();
    render(<CardMaterial ref={ref} data-testid="ref-material" />);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute("data-testid", "ref-material");
  });

  it("passes data attributes (data-face, data-chip-side, data-rotation)", () => {
    render(
      <CardMaterial
        data-face="verso"
        data-chip-side="right"
        data-rotation={180}
        data-testid="attrs-material"
      />
    );

    const element = screen.getByTestId("attrs-material");
    expect(element).toHaveAttribute("data-face", "verso");
    expect(element).toHaveAttribute("data-chip-side", "right");
    expect(element).toHaveAttribute("data-rotation", "180");
  });
});
