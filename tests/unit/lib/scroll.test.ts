import { describe, expect, it } from "vitest";
import { SECTION_IDS } from "@/i18n/config";
import { activeSection, scrollProgress } from "@/lib/scroll";

const tops = [0, 900, 3000, 4200, 5400, 6600];
const sections = SECTION_IDS.map((id, i) => ({ id, top: tops[i] }));
const VIEWPORT = 900;

describe("activeSection", () => {
  it.each([
    [0, "home"],
    [600, "work"],
    [2700, "skills"],
    [99999, "contact"],
  ])("at scrollY %i is %s", (scrollY, expected) => {
    expect(activeSection(sections, scrollY, VIEWPORT)).toBe(expected);
  });

  it("switches exactly when a section reaches 35% of the viewport", () => {
    expect(activeSection(sections, 584, VIEWPORT)).toBe("home");
    expect(activeSection(sections, 585, VIEWPORT)).toBe("work");
  });

  it("falls back to the first section when none has been reached", () => {
    expect(activeSection([{ id: "work", top: 900 }], 0, VIEWPORT)).toBe("work");
  });

  it("is home when there are no sections", () => {
    expect(activeSection([], 0, VIEWPORT)).toBe("home");
  });
});

describe("scrollProgress", () => {
  it.each([
    { top: 0, height: 2070, expected: 0 },
    { top: -585, height: 2070, expected: 0.5 },
    { top: -5000, height: 2070, expected: 1 },
    { top: 300, height: 2070, expected: 0 },
    { top: 0, height: 800, expected: 0 },
    { top: -50, height: 800, expected: 0 },
  ])("is $expected for a section $height tall with its top at $top", ({ top, height, expected }) => {
    expect(scrollProgress(top, height, VIEWPORT)).toBe(expected);
  });
});
