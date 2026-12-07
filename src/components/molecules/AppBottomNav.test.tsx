import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, test } from "vitest";
import { AppBottomNav } from "./AppBottomNav";

afterEach(() => {
  cleanup();
});

describe("AppBottomNav", () => {
  test("renders mobile bottom navigation links with active aria-current state", () => {
    render(
      <MemoryRouter initialEntries={["/settings/preferences"]}>
        <AppBottomNav
          ariaLabel="Primary navigation"
          items={[
            { to: "/", label: "Dashboard", icon: "dashboard" },
            { to: "/settings/preferences", label: "Settings", icon: "settings" },
            { to: "/settings/security", label: "Security", icon: "shield" },
          ]}
        />
      </MemoryRouter>,
    );

    const nav = screen.getByTestId("app-bottom-nav");
    expect(nav.getAttribute("aria-label")).toBe("Primary navigation");
    expect(screen.getByRole("link", { name: "Settings" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "Dashboard" }).getAttribute("aria-current")).toBeNull();
  });
});
