import { cleanup, render, screen } from "@testing-library/react";
import { isValidElement } from "react";
import { MemoryRouter, Route, Routes } from "react-router";
import { afterEach, expect, test } from "vitest";
import App, { ErrorBoundary, Layout } from "../app/root";
import routes from "../app/routes";
import HomeRoute from "../app/routes/home";
import { HomePage } from "../src/App";

afterEach(() => {
  cleanup();
});

test("declares the index route manifest pointing to routes/home.tsx", () => {
  expect(routes).toHaveLength(1);
  expect(routes[0]?.index).toBe(true);
  expect(routes[0]?.file).toBe("routes/home.tsx");
});

test("builds root Layout HTML document shell around children", () => {
  const element = Layout({ children: "Child content" });
  expect(isValidElement(element)).toBe(true);
  expect(element.type).toBe("html");
  expect(element.props.lang).toBe("en");
});

test("renders HomePage heading, logo, and CTA button", () => {
  render(<HomePage />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "app.title",
  );
  expect(
    screen.getByRole("img", { name: "app.logo_alt" }).getAttribute("src"),
  ).toBe("/assets/logo.svg");
  expect(screen.getByRole("button", { name: "app.cta" }).textContent).toBe(
    "app.cta",
  );
});

test("renders HomeRoute delegating to HomePage", () => {
  render(<HomeRoute />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "app.title",
  );
});

test("renders root ErrorBoundary fallback main landmark", () => {
  render(<ErrorBoundary />);
  expect(screen.getByRole("main").tagName).toBe("MAIN");
});

test("renders root App Outlet inside MemoryRouter", () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route element={<App />}>
          <Route index element={<HomeRoute />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "app.title",
  );
});
