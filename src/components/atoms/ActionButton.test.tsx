import { expect, test } from "vitest";
import { ActionButton } from "./ActionButton";

test("builds ActionButton element with explicit label", () => {
  const element = ActionButton({ label: "Confirm" });
  expect(element.props.children).toBe("Confirm");
});
