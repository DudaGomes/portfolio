import { expect, test } from "@playwright/test";

test("/pt is published with pt-BR lang", async ({ page }) => {
  const res = await page.goto("/pt");
  expect(res?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
});

test("/creative is English", async ({ page }) => {
  const res = await page.goto("/creative");
  expect(res?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("/pt/creative responds", async ({ page }) => {
  const res = await page.goto("/pt/creative");
  expect(res?.status()).toBe(200);
});

test("unknown URL is a branded 404 with a link home", async ({ page }) => {
  const res = await page.goto("/does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Back home" })).toHaveAttribute("href", "/");
});
