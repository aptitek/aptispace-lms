import { describe, expect, test } from "vitest";
import {
  buildGuillocheGeometry,
  harmonicPseudoNoise,
  hashGuillocheSeed,
} from "./guilloche-geometry";

describe("Procedural guilloche security geometry", () => {
  test("computes distinct positive FNV-1a seeds and bounded harmonic noise", () => {
    const aptitekHash = hashGuillocheSeed("Aptitek");
    const academyHash = hashGuillocheSeed("AptiSpace Academy");
    expect(aptitekHash).toBeGreaterThan(0);
    expect(aptitekHash).not.toBe(academyHash);

    const n = harmonicPseudoNoise(Math.PI / 3, 12345);
    expect(n).toBeGreaterThanOrEqual(-1);
    expect(n).toBeLessThanOrEqual(1);
  });

  test("generates deterministic wave bands and spirograph rosettes", () => {
    const g1 = buildGuillocheGeometry("Aptitek", "medium", 0.5);
    const g2 = buildGuillocheGeometry("Aptitek", "medium", 0.5);

    expect(g1.rosettes).toHaveLength(4);
    expect(g1.topWaves).toHaveLength(4);
    expect(g1.bottomWaves).toHaveLength(4);
    expect(g1.rosettes[0]?.points.length).toBe(321);
    expect(g1.rosettes[0]?.cx).toBe(g2.rosettes[0]?.cx);
  });
});
