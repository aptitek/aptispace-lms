import { cleanup, render, screen } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test } from "vitest";
import { createAppI18n } from "../../client/i18n/instance";
import { MrzZone } from "./MrzZone";

afterEach(() => {
  cleanup();
});

describe("MrzZone atom", () => {
  test("renders 3-line ICAO 9303 TD-1 MRZ from cardData and validates check digits", () => {
    const i18n = createAppI18n("en");
    render(
      <I18nextProvider i18n={i18n}>
        <MrzZone
          cardData={{
            documentCode: "I",
            issuingState: "APT",
            documentNumber: "0942",
            surname: "MERCER",
            givenNames: "ALEX",
          }}
          showValidation
        />
      </I18nextProvider>,
    );

    const code = screen.getByTestId("mrz-zone-code");
    const lines = (code.textContent ?? "").split("\n");
    expect(lines).toHaveLength(3);
    expect(lines[2]).toContain("MERCER<<ALEX");
    expect(screen.getByTestId("mrz-valid-pill").textContent).toContain(
      "ICAO OK",
    );
  });

  test("displays invalid status pill when custom MRZ lines are malformed", () => {
    const i18n = createAppI18n("en");
    render(
      <I18nextProvider i18n={i18n}>
        <MrzZone lines={["BAD", "MRZ", "DATA"]} showValidation />
      </I18nextProvider>,
    );

    expect(screen.getByTestId("mrz-invalid-pill").textContent).toContain(
      "CHECK ERR",
    );
  });
});
