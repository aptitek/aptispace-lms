import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { AccordionSection } from "./AccordionSection";

afterEach(() => {
  cleanup();
});

describe("AccordionSection", () => {
  test("toggles aria-expanded and hides panel body when collapsed", () => {
    const onToggle = vi.fn();
    const { rerender } = render(
      <AccordionSection
        id="schools"
        title="Schools"
        summary="Aptitek"
        count={4}
        isOpen={true}
        onToggle={onToggle}
      >
        <span>Grid Body</span>
      </AccordionSection>,
    );

    const trigger = screen.getByTestId("accordion-schools-trigger");
    const panel = screen.getByTestId("accordion-schools-panel");
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    expect(panel.hasAttribute("hidden")).toBe(false);
    expect(screen.getByTestId("accordion-schools-summary").textContent).toBe(
      "Aptitek",
    );

    fireEvent.click(trigger);
    expect(onToggle).toHaveBeenCalledTimes(1);

    rerender(
      <AccordionSection
        id="schools"
        title="Schools"
        summary="Aptitek"
        count={4}
        isOpen={false}
        onToggle={onToggle}
      >
        <span>Grid Body</span>
      </AccordionSection>,
    );
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(panel.hasAttribute("hidden")).toBe(true);
  });
});
