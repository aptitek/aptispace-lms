import { describe, expect, test } from "vitest";
import {
  buildElectronicsGeometry,
  generateSpiralPath,
} from "./electronics-geometry";

describe("ISO 7810 / 7816 smartcard electronics geometry", () => {
  test("generates multi-turn rounded spiral antenna paths", () => {
    const path = generateSpiralPath({
      turns: 4,
      baseX: 24,
      baseY: 24,
      baseW: 808,
      baseH: 492,
      spacing: 7,
      baseRadius: 26,
    });
    expect(path.startsWith("M 50.00 24.00")).toBe(true);
    expect(path).toContain("A 26 26");
    expect(path).toContain("C ");
  });

  test("builds 8-pin ISO 7816 contact pads, 6 wire bonds, and mirrors back side", () => {
    const front = buildElectronicsGeometry("front");
    const back = buildElectronicsGeometry("back");

    expect(front.mirrored).toBe(false);
    expect(back.mirrored).toBe(true);
    expect(front.contactPads).toHaveLength(8);
    expect(front.wireBondPaths).toHaveLength(6);
    expect(front.connectorPaths).toHaveLength(2);
  });
});
