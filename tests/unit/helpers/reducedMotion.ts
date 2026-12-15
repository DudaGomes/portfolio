import { act } from "@testing-library/react";
import { vi } from "vitest";

/**
 * Makes matchMedia report the given prefers-reduced-motion setting for the current test.
 * Returns a function that changes the setting, as the visitor would mid-visit.
 */
export function mockReducedMotion(initial: boolean) {
  let reduced = initial;
  const listeners = new Set<() => void>();

  vi.mocked(window.matchMedia).mockImplementation(
    (query) =>
      ({
        get matches() {
          return query === "(prefers-reduced-motion: reduce)" && reduced;
        },
        addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
        removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
      }) as unknown as MediaQueryList,
  );

  return (value: boolean) =>
    act(() => {
      reduced = value;
      listeners.forEach((listener) => listener());
    });
}
