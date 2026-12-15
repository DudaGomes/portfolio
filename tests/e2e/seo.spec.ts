import { expect, test } from "@playwright/test";
import { en } from "../../src/content/en";
import { pt } from "../../src/content/pt";

const pathOf = (url: string) => {
  const { pathname, search } = new URL(url, "http://localhost");
  return pathname + search;
};

for (const { path, title, description } of [
  { path: "/", title: en.meta.title, description: en.meta.description },
  { path: "/pt", title: pt.meta.title, description: pt.meta.description },
  { path: "/creative", title: en.meta.creativeTitle, description: en.meta.creativeDescription },
  { path: "/pt/creative", title: pt.meta.creativeTitle, description: pt.meta.creativeDescription },
]) {
  test(`${path} has its own title, canonical URL and link preview`, async ({ page, request }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(pathOf(canonical!)).toBe(path);

    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    const res = await request.get(pathOf(image!));
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toBe("image/png");
  });
}

for (const path of ["/", "/pt", "/does-not-exist"]) {
  test(`${path} links the site icon`, async ({ page, request }) => {
    await page.goto(path);
    const href = await page.locator('link[rel="icon"]').getAttribute("href");
    const res = await request.get(href!);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("image/svg+xml");
  });
}

test("a 404 has a title and is not presented as a page of the site", async ({ page }) => {
  await page.goto("/does-not-exist");
  await expect(page).toHaveTitle(en.notFound.title);
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  await expect(page.locator('link[rel="canonical"], link[rel="alternate"]')).toHaveCount(0);
  await expect(page.locator('meta[property^="og:"]')).toHaveCount(0);
});

test("the sitemap lists the pages of both languages", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.status()).toBe(200);
  const urls = [...(await res.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => pathOf(url));
  expect(urls).toEqual(["/", "/creative", "/pt", "/pt/creative"]);
});

test("robots.txt points to the sitemap", async ({ request }) => {
  const res = await request.get("/robots.txt");
  expect(res.status()).toBe(200);
  expect(await res.text()).toMatch(/^Sitemap: .+\/sitemap\.xml$/m);
});
