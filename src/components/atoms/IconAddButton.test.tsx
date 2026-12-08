import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { IconAddButton } from "./IconAddButton";

afterEach(() => {
  cleanup();
});

describe("IconAddButton", () => {
  test("renders an icon-only button with aria-label and triggers onClick", () => {
    const onClick = vi.fn();
    render(
      <IconAddButton
        ariaLabel="Add a new school"
        dataTestId="add-school-btn"
        onClick={onClick}
      />,
    );

    const btn = screen.getByTestId("add-school-btn");
    expect(btn.getAttribute("aria-label")).toBe("Add a new school");
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
