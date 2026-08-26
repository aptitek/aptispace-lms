import { render, screen, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import i18n from "~/i18n/i18n.config";
import { IcaoMrzZone } from "./IcaoMrzZone";
import type { Td1MrzData } from "~/lib/icao9303";

describe("IcaoMrzZone (TD1 3-Line Machine Readable Zone Atom)", () => {
  const sampleData: Td1MrzData = {
    issuingState: "FRA",
    documentNumber: "STU123456",
    birthDate: "050315",
    sex: "M",
    expiryDate: "270831",
    nationality: "FRA",
    surname: "MARTIN",
    givenNames: "LUCAS",
    optionalData1: "APTISPACE",
  };

  it("renders 3 formatted OCR-B lines when given structured data", async () => {
    await act(async () => {
      await i18n.changeLanguage("en");
    });
    render(<IcaoMrzZone data={sampleData} />);

    const mrzZone = screen.getByRole("region", {
      name: /machine readable zone/i,
    });
    expect(mrzZone).toBeInTheDocument();

    const codeElement = mrzZone.querySelector("code");
    expect(codeElement).toBeInTheDocument();
    const lines = codeElement?.textContent?.split("\n") || [];
    expect(lines).toHaveLength(3);
    expect(lines[0]).toHaveLength(30);
    expect(lines[1]).toHaveLength(30);
    expect(lines[2]).toHaveLength(30);
  });

  it("renders explicit 3 lines array", () => {
    const rawLines: [string, string, string] = [
      "I<UTLA123456781SCH104<<<<<<<<<",
      "0401019M2806309UTL<<<<<<<<<<<7",
      "ALEXANDRE<<LEO<<<<<<<<<<<<<<<<",
    ];

    render(<IcaoMrzZone lines={rawLines} />);
    const codeElement = screen.getByText((content) =>
      content.includes("ALEXANDRE<<LEO"),
    );
    expect(codeElement).toBeInTheDocument();
  });

  it("displays validation badge when showValidation is enabled", () => {
    render(<IcaoMrzZone data={sampleData} showValidation />);
    expect(screen.getByTestId("mrz-valid-badge")).toBeInTheDocument();
  });

  it("warns on invalid lines length when showValidation is enabled", () => {
    const corruptedLines = ["INVALID_SHORT", "LINE2", "LINE3"] as unknown as [
      string,
      string,
      string,
    ];
    render(<IcaoMrzZone lines={corruptedLines} showValidation />);
    expect(screen.getByTestId("mrz-invalid-badge")).toBeInTheDocument();
  });
});
