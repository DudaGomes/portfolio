import { expect, test, type Page } from "@playwright/test";

/** Opens the page with reduced motion and waits until its scripts have had their chance to move things. */
async function openReduced(page: Page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  // set once the page has loaded and its scripts run: see SmoothScroll
  await expect(page.locator("html")).toHaveAttribute("data-scroll-behavior", "smooth");
}

test("the hero shows its poster instead of the video", async ({ page }) => {
  await openReduced(page);
  await expect(page.locator("video")).toHaveCount(0);
  await expect(page.locator('img[src*="poster"]')).toBeVisible();
  await expect(page.locator('img[src*="poster"]')).toHaveCSS("opacity", "1");
});

test("the rotating word stays still", async ({ page }) => {
  await openReduced(page);
  const word = page.locator('h1 [data-active="true"]');
  const before = await word.textContent();
  expect(before).toBeTruthy();
  await page.waitForTimeout(5000);
  expect(await word.textContent()).toBe(before);
});

test("the project screenshots stay still while the page scrolls", async ({ page }) => {
  // large enough for the pinned showcase, so only reduced motion turns it off
  await page.setViewportSize({ width: 1440, height: 900 });
  await openReduced(page);
  for (const project of await page.locator("#work article").all()) {
    await project.evaluate((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + el.clientHeight / 2, behavior: "instant" });
    });
    const shot = project.getByRole("img");
    await expect
      .poll(() => shot.evaluate((img: HTMLImageElement) => img.complete && img.naturalHeight > 0))
      .toBe(true);
    // the showcase moves the screenshot on the frame after a scroll
    await page.evaluate(
      () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
    );
    await expect(shot).toHaveCSS("transform", "none");
  }
});

test("there is no smooth scrolling", async ({ page }) => {
  await openReduced(page);
  expect(
    await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior),
  ).not.toBe("smooth");
});
