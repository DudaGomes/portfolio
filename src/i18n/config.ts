export type Locale = "en" | "pt";

export const SECTION_IDS = ["home", "work", "skills", "about", "journey", "contact"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export function isPtPublished(): boolean {
  return process.env.NEXT_PUBLIC_PT_PUBLISHED === "true";
}

export function availableLocales(): Locale[] {
  return isPtPublished() ? ["en", "pt"] : ["en"];
}

export function htmlLang(locale: Locale): "en" | "pt-BR" {
  return locale === "pt" ? "pt-BR" : "en";
}

export function homeHref(locale: Locale, section?: SectionId): string {
  const base = locale === "pt" ? "/pt" : "/";
  return section && section !== "home" ? `${base}#${section}` : base;
}

export function creativeHref(locale: Locale): "/creative" | "/pt/creative" {
  return locale === "pt" ? "/pt/creative" : "/creative";
}
