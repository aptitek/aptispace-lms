import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import { Avatar, CardAvatar } from "./Avatar";

describe("Avatar Atom Component", () => {
  it("renders with default props and placeholder", () => {
    render(<Avatar data-testid="test-avatar" />);
    const avatar = screen.getByTestId("test-avatar");
    expect(avatar).toBeInTheDocument();
    expect(avatar).toHaveAttribute("data-shape", "rounded");
  });

  it("renders image with non-stretching object-cover class", () => {
    render(
      <Avatar
        src="https://example.com/photo.jpg"
        alt="User portrait"
        data-testid="img-avatar"
      />,
    );
    const img = screen.getByTestId("avatar-image");
    expect(img).toBeInTheDocument();
    expect(img.className).toContain("avatar__image");
  });

  it("renders with MD3 shapes (squircle, clover, burst, hexagon)", () => {
    render(<Avatar shape="clover" data-testid="clover-avatar" />);
    expect(screen.getByTestId("clover-avatar")).toHaveAttribute(
      "data-shape",
      "clover",
    );

    render(<Avatar shape="squircle" data-testid="squircle-avatar" />);
    expect(screen.getByTestId("squircle-avatar")).toHaveAttribute(
      "data-shape",
      "squircle",
    );
  });

  it("handles editable image update via URL", () => {
    const handleImageChange = vi.fn();
    render(
      <Avatar
        editable
        onImageChange={handleImageChange}
        data-testid="editable-avatar"
      />,
    );

    const trigger = screen.getByTestId("avatar-edit-trigger");
    fireEvent.click(trigger);

    expect(screen.getByTestId("avatar-editor-modal")).toBeInTheDocument();

    const input = screen.getByTestId("avatar-url-input");
    fireEvent.change(input, {
      target: { value: "https://example.com/avatar.jpg" },
    });
    fireEvent.click(screen.getByTestId("avatar-url-submit"));

    expect(handleImageChange).toHaveBeenCalledWith(
      "https://example.com/avatar.jpg",
    );
  });

  it("renders backward-compatible CardAvatar", () => {
    render(
      <CardAvatar size="cnie" hasFramingGuides data-testid="cnie-avatar" />,
    );
    expect(screen.getByTestId("cnie-avatar")).toBeInTheDocument();
    expect(screen.getByTestId("biometric-guides")).toBeInTheDocument();
  });
});
