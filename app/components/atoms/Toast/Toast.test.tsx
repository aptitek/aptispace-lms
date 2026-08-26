import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ThemeProvider } from "~/context/ThemeContext";
import { Toaster, toast } from "./Toaster";

describe("Toaster Atom Component", () => {
  it("renders Toaster notifications container into the DOM", () => {
    render(
      <ThemeProvider defaultTheme="light">
        <Toaster />
      </ThemeProvider>,
    );
    expect(
      screen.getByRole("region", { name: /Notifications/i }),
    ).toBeInTheDocument();
  });

  it("exports toast functions correctly", () => {
    expect(typeof toast).toBe("function");
    expect(typeof toast.error).toBe("function");
    expect(typeof toast.success).toBe("function");
    expect(typeof toast.warning).toBe("function");
    expect(typeof toast.info).toBe("function");
  });
});
