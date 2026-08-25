import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { GithubLoginCard } from "./GithubLoginCard";

describe("GithubLoginCard", () => {
  it("renders with default title, subtitle, and login CTA", () => {
    render(<GithubLoginCard />);
    expect(screen.getByTestId("github-login-card")).toBeInTheDocument();
    expect(screen.getByTestId("login-card-title")).toBeInTheDocument();
    expect(screen.getByTestId("login-card-subtitle")).toBeInTheDocument();
    expect(screen.getByTestId("github-auth-button")).toBeInTheDocument();
    expect(screen.getByTestId("security-notice")).toBeInTheDocument();
  });

  it("handles login button click", async () => {
    const handleLogin = vi.fn();
    const user = userEvent.setup();

    render(<GithubLoginCard onLogin={handleLogin} />);
    const button = screen.getByTestId("github-auth-button");

    await user.click(button);
    expect(handleLogin).toHaveBeenCalledTimes(1);
  });

  it("renders and triggers guest exploration when enabled", async () => {
    const handleGuest = vi.fn();
    const user = userEvent.setup();

    render(<GithubLoginCard onGuestExplore={handleGuest} />);
    const guestBtn = screen.getByTestId("guest-explore-button");
    expect(guestBtn).toBeInTheDocument();

    await user.click(guestBtn);
    expect(handleGuest).toHaveBeenCalledTimes(1);
  });

  it("supports custom title and subtitle", () => {
    render(
      <GithubLoginCard
        title="Custom Sign In"
        subtitle="Custom description text"
      />
    );

    expect(screen.getByText("Custom Sign In")).toBeInTheDocument();
    expect(screen.getByText("Custom description text")).toBeInTheDocument();
  });
});
