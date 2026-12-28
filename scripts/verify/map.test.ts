import { describe, expect, it } from "vitest";
import { features, featureText, hasJourney, mappedScreens, realScreens } from "./screens.ts";

describe("feature map", () => {
  const mapped = mappedScreens();

  it("lists every page in src/pages, and nothing else (fix: the screens table in features/README.md)", () => {
    expect(mapped.map((s) => s.file).sort()).toEqual(realScreens());
  });

  it("gives each screen a feature file that exists", () => {
    const known = features();
    for (const s of mapped) expect(known, s.file).toContain(s.feature);
  });

  it.each(features())("%s has a journey, screens and the four sections", (feature) => {
    expect(hasJourney(feature), `journeys/${feature}.ts`).toBe(true);
    expect(mapped.some((s) => s.feature === feature)).toBe(true);
    expect([...featureText(feature).matchAll(/^## (.+)$/gm)].map((m) => m[1])).toEqual([
      "Sub-features",
      "How to get to it (user POV)",
      "Driving it with verify.ts",
      "Gotchas",
    ]);
  });
});
