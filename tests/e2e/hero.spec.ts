import { expect, test } from "@playwright/test";

// the page hides a broken video behind the poster, so nothing else would show it
test("the hero video plays in place of its poster", async ({ page, browserName }) => {
  await page.goto("/");
  const video = page.locator("#home video");
  await expect
    .poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime), { timeout: 15_000 })
    .toBeGreaterThan(0);
  await expect(page.locator('#home img[src*="poster"]')).toHaveCSS("opacity", "0");
  const source = await video.evaluate((el: HTMLVideoElement) => new URL(el.currentSrc).pathname);
  expect(source).toBe(browserName === "webkit" ? "/hero/hero.mov" : "/hero/hero.webm");
});
