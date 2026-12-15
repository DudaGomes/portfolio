import { afterEach, describe, expect, it, vi } from "vitest";
import {
  availableLocales,
  creativeHref,
  homeHref,
  htmlLang,
  isPtPublished,
} from "@/i18n/config";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("homeHref", () => {
  it("builds EN hrefs", () => {
    expect(homeHref("en")).toBe("/");
    expect(homeHref("en", "home")).toBe("/");
    expect(homeHref("en", "journey")).toBe("/#journey");
  });

  it("builds PT hrefs", () => {
    expect(homeHref("pt")).toBe("/pt");
    expect(homeHref("pt", "contact")).toBe("/pt#contact");
  });
});

describe("creativeHref", () => {
  it("builds per-locale hrefs", () => {
    expect(creativeHref("en")).toBe("/creative");
    expect(creativeHref("pt")).toBe("/pt/creative");
  });
});

describe("PT publish flag", () => {
  it("is EN-only when unset", () => {
    vi.stubEnv("NEXT_PUBLIC_PT_PUBLISHED", "");
    expect(isPtPublished()).toBe(false);
    expect(availableLocales()).toEqual(["en"]);
  });

  it("is EN-only when 'false'", () => {
    vi.stubEnv("NEXT_PUBLIC_PT_PUBLISHED", "false");
    expect(availableLocales()).toEqual(["en"]);
  });

  it("includes PT when 'true'", () => {
    vi.stubEnv("NEXT_PUBLIC_PT_PUBLISHED", "true");
    expect(isPtPublished()).toBe(true);
    expect(availableLocales()).toEqual(["en", "pt"]);
  });
});

describe("htmlLang", () => {
  it("maps locales to html lang", () => {
    expect(htmlLang("en")).toBe("en");
    expect(htmlLang("pt")).toBe("pt-BR");
  });
});
