import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { GithubAuthButton } from "./GithubAuthButton";

describe("GithubAuthButton", () => {
  it("renders with default label and icon", () => {
    render(<GithubAuthButton />);
    const button = screen.getByTestId("github-auth-button");
    expect(button).toBeInTheDocument();
    expect(screen.getByTestId("github-auth-icon")).toBeInTheDocument();
  });

  it("handles custom click callback", async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<GithubAuthButton onClick={handleClick} />);
    const button = screen.getByTestId("github-auth-button");

    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("displays loading spinner and disables button when isLoading is true", () => {
    render(<GithubAuthButton isLoading loadingLabel="Connecting..." />);
    const button = screen.getByTestId("github-auth-button");

    expect(button).toBeDisabled();
    expect(screen.getByTestId("github-auth-spinner")).toBeInTheDocument();
    expect(screen.getByText("Connecting...")).toBeInTheDocument();
  });
});
