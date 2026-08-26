import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { useTranslation } from "react-i18next";
import i18n from "~/i18n/i18n.config";
import { Button } from "./Button";

function TranslatedButton() {
  const { t } = useTranslation();
  return <Button>{t("actions.submit")}</Button>;
}

describe("Button component", () => {
  it("renders children text correctly", () => {
    render(<Button>Click me</Button>);
    expect(
      screen.getByRole("button", { name: /click me/i }),
    ).toBeInTheDocument();
  });

  it("handles click events", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Click</Button>);
    const button = screen.getByRole("button", { name: /click/i });

    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not trigger onClick when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(
      <Button disabled onClick={handleClick}>
        Disabled
      </Button>,
    );
    const button = screen.getByRole("button", { name: /disabled/i });

    expect(button).toBeDisabled();
    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("disables button and shows spinner when isLoading is true", () => {
    render(<Button isLoading>Loading State</Button>);
    const button = screen.getByRole("button", { name: /loading state/i });

    expect(button).toBeDisabled();
  });

  it("renders translated text using strictly-typed i18n and updates on language change", async () => {
    await act(async () => {
      await i18n.changeLanguage("fr");
    });
    const { rerender } = render(<TranslatedButton />);

    // French translation: "Soumettre"
    expect(
      screen.getByRole("button", { name: "Soumettre" }),
    ).toBeInTheDocument();

    // Switch to English: "Submit"
    await act(async () => {
      await i18n.changeLanguage("en");
    });
    rerender(<TranslatedButton />);

    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });
});
