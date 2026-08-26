import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { UserCard } from "./UserCard";

describe("UserCard Molecule Component", () => {
  it("renders user information and initial avatar", () => {
    render(
      <UserCard
        displayName="Elena Rostova"
        email="elena@aptispace.io"
        role="STUDENT"
        data-testid="test-user-card"
      />,
    );
    expect(screen.getByTestId("test-user-card-name")).toHaveTextContent(
      "Elena Rostova",
    );
    expect(screen.getByTestId("test-user-card-email")).toHaveTextContent(
      "elena@aptispace.io",
    );
    expect(
      screen.getByTestId("test-user-card-initial-avatar"),
    ).toHaveTextContent("E");
    expect(screen.getByText("STUDENT")).toBeInTheDocument();
  });

  it("renders with custom action button", () => {
    render(
      <UserCard
        displayName="Administrator"
        action={<button data-testid="edit-btn">Edit</button>}
      />,
    );
    expect(screen.getByTestId("edit-btn")).toBeInTheDocument();
  });
});
