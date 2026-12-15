import type { Metadata } from "next";
import { getDictionary } from "@/content";
import { en } from "@/content/en";
import { SITE } from "@/content/site";
import { availableLocales, creativeHref, homeHref, htmlLang, type Locale } from "@/i18n/config";

type PageKey = "home" | "creative";

const OG_LOCALE: Record<Locale, string> = { en: "en_US", pt: "pt_BR" };

/** Origin of the published site, without a trailing slash. */
export function siteUrl(): string {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");
  return url.replace(/\/+$/, "");
}

/** The preview image is left out: Next adds it from the opengraph-image files. */
export function buildMetadata(locale: Locale, page: PageKey): Metadata {
  const { meta } = getDictionary(locale);
  const title = page === "home" ? meta.title : meta.creativeTitle;
  const description = page === "home" ? meta.description : meta.creativeDescription;
  const pathFor = page === "home" ? (l: Locale) => homeHref(l) : creativeHref;

  return {
    metadataBase: new URL(siteUrl()),
    title,
    description,
    alternates: {
      canonical: pathFor(locale),
      languages: Object.fromEntries(availableLocales().map((l) => [htmlLang(l), pathFor(l)])),
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title,
      description,
      url: pathFor(locale),
      locale: OG_LOCALE[locale],
    },
  };
}

/** The nulls drop what a 404 would otherwise inherit from its layout. */
export const notFoundMetadata: Metadata = {
  title: en.notFound.title,
  description: null,
  alternates: null,
  openGraph: null,
};
