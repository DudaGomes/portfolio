import { beforeEach, describe, expect, it, vi } from "vitest";
import * as globalNotFound from "@/app/global-not-found";
import * as ptNotFound from "@/app/(pt)/not-found";
import * as ptCreativePage from "@/app/(pt)/pt/creative/page";
import * as ptHomePage from "@/app/(pt)/pt/page";
import sitemap from "@/app/sitemap";
import { en } from "@/content/en";
import { pt } from "@/content/pt";
import { buildMetadata, siteUrl } from "@/lib/metadata";

// the fonts of the shell need the Next compiler
vi.mock("@/components/RootShell/RootShell", () => ({ RootShell: () => null }));

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
  vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
  vi.stubEnv("NEXT_PUBLIC_PT_PUBLISHED", "");
});

describe("siteUrl", () => {
  it("prefers NEXT_PUBLIC_SITE_URL", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "example.vercel.app");
    expect(siteUrl()).toBe("https://example.com");
  });

  it("falls back to the Vercel production URL", () => {
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "example.vercel.app");
    expect(siteUrl()).toBe("https://example.vercel.app");
  });

  it("falls back to localhost", () => {
    expect(siteUrl()).toBe("http://localhost:3000");
  });

  it("strips a trailing slash", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com/");
    expect(siteUrl()).toBe("https://example.com");
  });
});

describe("buildMetadata", () => {
  it("describes the EN home page", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");
    const metadata = buildMetadata("en", "home");
    expect(metadata.title).toBe(en.meta.title);
    expect(metadata.description).toBe(en.meta.description);
    expect(metadata.metadataBase).toEqual(new URL("https://example.com"));
    expect(metadata.alternates?.canonical).toBe("/");
    expect(metadata.openGraph).toMatchObject({
      title: en.meta.title,
      description: en.meta.description,
      locale: "en_US",
      url: "/",
    });
  });

  it("describes the PT creative page", () => {
    const metadata = buildMetadata("pt", "creative");
    expect(metadata.title).toBe(pt.meta.creativeTitle);
    expect(metadata.description).toBe(pt.meta.creativeDescription);
    expect(metadata.alternates?.canonical).toBe("/pt/creative");
    expect(metadata.openGraph).toMatchObject({
      title: pt.meta.creativeTitle,
      description: pt.meta.creativeDescription,
      locale: "pt_BR",
      url: "/pt/creative",
    });
  });

  it("links only EN while PT is unpublished", () => {
    expect(buildMetadata("en", "home").alternates?.languages).toEqual({ en: "/" });
    expect(buildMetadata("en", "creative").alternates?.languages).toEqual({ en: "/creative" });
  });

  it("links both languages once PT is published", () => {
    vi.stubEnv("NEXT_PUBLIC_PT_PUBLISHED", "true");
    expect(buildMetadata("en", "home").alternates?.languages).toEqual({ en: "/", "pt-BR": "/pt" });
    expect(buildMetadata("en", "creative").alternates?.languages).toEqual({
      en: "/creative",
      "pt-BR": "/pt/creative",
    });
  });

  it("leaves the image to the opengraph-image files", () => {
    for (const locale of ["en", "pt"] as const) {
      for (const page of ["home", "creative"] as const) {
        expect(buildMetadata(locale, page).openGraph).not.toHaveProperty("images");
      }
    }
  });
});

describe("404 metadata", () => {
  it.each([
    ["global", globalNotFound.metadata],
    ["PT", ptNotFound.metadata],
  ])("%s 404 has its own title and drops the page's canonical and preview", (_name, metadata) => {
    expect(metadata).toMatchObject({
      title: en.notFound.title,
      description: null,
      alternates: null,
      openGraph: null,
    });
  });
});

describe("PT page metadata", () => {
  const pages = [
    ["/pt", ptHomePage, pt.meta.title],
    ["/pt/creative", ptCreativePage, pt.meta.creativeTitle],
  ] as const;

  it.each(pages)("%s is a 404 while PT is unpublished", (_path, page) => {
    expect(() => page.generateMetadata()).toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  });

  it.each(pages)("%s describes itself once PT is published", (_path, page, title) => {
    vi.stubEnv("NEXT_PUBLIC_PT_PUBLISHED", "true");
    expect(page.generateMetadata().title).toBe(title);
  });
});

describe("sitemap", () => {
  it("lists only EN while PT is unpublished", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");
    expect(sitemap().map((e) => e.url)).toEqual([
      "https://example.com/",
      "https://example.com/creative",
    ]);
  });

  it("adds the PT pages once published", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");
    vi.stubEnv("NEXT_PUBLIC_PT_PUBLISHED", "true");
    expect(sitemap().map((e) => e.url)).toEqual([
      "https://example.com/",
      "https://example.com/creative",
      "https://example.com/pt",
      "https://example.com/pt/creative",
    ]);
  });
});
