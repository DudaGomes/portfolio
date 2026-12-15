import type { MetadataRoute } from "next";
import { availableLocales, creativeHref, homeHref } from "@/i18n/config";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  return availableLocales()
    .flatMap((locale) => [homeHref(locale), creativeHref(locale)])
    .map((path) => ({ url: siteUrl() + path }));
}
