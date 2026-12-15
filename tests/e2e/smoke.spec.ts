import { expect, test } from "@playwright/test";

test("home responds in English", async ({ page }) => {
  const res = await page.goto("/");
  expect(res?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(28, 37, 68)");
});
