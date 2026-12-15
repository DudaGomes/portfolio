import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { RotatingWord } from "@/components/RotatingWord/RotatingWord";
import { en } from "@/content/en";
import { pt } from "@/content/pt";

const words = en.hero.words;

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

function visibleWord(container: HTMLElement) {
  return container.querySelector('[data-active="true"]')?.textContent;
}

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

describe("RotatingWord", () => {
  it("cycles through the words and back to the first", () => {
    const { container } = render(<RotatingWord words={words} />);
    expect(visibleWord(container)).toBe(words[0]);

    advance(2200);
    expect(visibleWord(container)).toBe(words[1]);

    advance(4 * 2200);
    expect(visibleWord(container)).toBe(words[0]);
    expect(container.querySelectorAll('[data-active="true"]')).toHaveLength(1);
  });

  it("is hidden from assistive tech", () => {
    const { container } = render(<RotatingWord words={words} />);
    expect(container.querySelector('[data-active="true"]')?.parentElement).toHaveAttribute(
      "aria-hidden",
      "true",
    );
  });

  it("stays on the first word under reduced motion", () => {
    vi.mocked(window.matchMedia).mockImplementation(
      (query) =>
        ({
          matches: query === "(prefers-reduced-motion: reduce)",
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }) as unknown as MediaQueryList,
    );
    const { container } = render(<RotatingWord words={words} />);
    advance(10_000);
    expect(visibleWord(container)).toBe(words[0]);
  });

  it("reserves the width of the longest word", () => {
    const { container } = render(<RotatingWord words={pt.hero.words} />);
    const sizer = container.querySelector("[data-rot-sizer]");
    expect(sizer).toHaveTextContent(/^agentes de IA$/);
    expect(sizer).toHaveAttribute("aria-hidden", "true");
  });
});
