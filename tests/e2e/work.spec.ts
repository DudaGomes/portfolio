import { expect, test, type Page } from "@playwright/test";
import { en } from "../../src/content/en";
import { pt } from "../../src/content/pt";

function firstProject(page: Page) {
  const project = page.locator("#work article").first();
  return { project, pinned: project.locator(":scope > div"), shot: project.getByRole("img") };
}

/** Scrolls to the given distance past the top of the first project. */
async function scrollIntoProject(page: Page, distance: number) {
  await firstProject(page).project.evaluate((el, y) => {
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + y, behavior: "instant" });
  }, distance);
}

async function waitForShot(page: Page) {
  await expect
    .poll(() =>
      firstProject(page).shot.evaluate(
        (img: HTMLImageElement) => img.complete && img.naturalHeight > 0,
      ),
    )
    .toBe(true);
}

function translateY(page: Page) {
  return firstProject(page).shot.evaluate((img) => {
    const { transform } = getComputedStyle(img);
    return transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
  });
}

/** Proves that the script is moving the screenshot, so finding it still later on means something. */
async function expectShowcaseRunning(page: Page) {
  await scrollIntoProject(page, 400);
  await waitForShot(page);
  await expect.poll(() => translateY(page)).toBeLessThan(0);
}

/** Long enough for the script to react to a scroll, which it does on the next frame. */
async function nextFrames(page: Page) {
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  );
}

test.describe("desktop", () => {
  test.skip(({ isMobile }) => isMobile, "pinned showcase needs a large screen");

  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
  });

  test("the project stays pinned while its screenshot scrolls", async ({ page }) => {
    await page.goto("/");
    await scrollIntoProject(page, 400);
    await waitForShot(page);
    const pinnedTop = () =>
      firstProject(page).pinned.evaluate((el) => Math.abs(el.getBoundingClientRect().top));
    await expect.poll(pinnedTop).toBeLessThanOrEqual(1);
    await expect.poll(() => translateY(page)).toBeLessThan(0);

    const before = await translateY(page);
    await scrollIntoProject(page, 1000);
    await expect.poll(() => translateY(page)).toBeLessThan(before);
    await expect.poll(pinnedTop).toBeLessThanOrEqual(1);
  });

  test("the screenshot goes from its very top to its very bottom", async ({ page }) => {
    await page.goto("/");
    const { project, shot } = firstProject(page);
    await scrollIntoProject(page, 0);
    await waitForShot(page);
    // scroll positions snap to whole pixels, and the screenshot moves faster than the page
    await expect.poll(async () => Math.abs(await translateY(page))).toBeLessThan(2);

    await scrollIntoProject(page, await project.evaluate((el) => el.clientHeight));
    const gapBelow = () =>
      shot.evaluate(
        (img) =>
          img.parentElement!.getBoundingClientRect().bottom - img.getBoundingClientRect().bottom,
      );
    await expect.poll(async () => Math.abs(await gapBelow())).toBeLessThan(2);
  });

  test("a phone in landscape gets the static layout", async ({ page }) => {
    await page.goto("/");
    await expectShowcaseRunning(page);

    // turning the showcase off also clears what it did
    await page.setViewportSize({ width: 932, height: 430 });
    const { pinned, shot } = firstProject(page);
    await expect(pinned).not.toHaveCSS("position", "sticky");
    await expect(shot).toHaveCSS("transform", "none");
  });

  test("reduced motion gets the static layout", async ({ page }) => {
    await page.goto("/");
    await expectShowcaseRunning(page);

    await page.emulateMedia({ reducedMotion: "reduce" });
    const { pinned, shot } = firstProject(page);
    await expect(pinned).not.toHaveCSS("position", "sticky");
    await expect(shot).toHaveCSS("transform", "none");
    await scrollIntoProject(page, 100);
    await nextFrames(page);
    await expect(shot).toHaveCSS("transform", "none");
    await expect(page.getByText(en.work.note)).toBeHidden();
  });

  for (const path of ["/", "/pt"]) {
    for (const [width, height] of [
      [1440, 900],
      [1280, 720],
      [901, 640],
    ]) {
      test(`project text fits below the nav on ${path} at ${width}x${height}`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        const navBottom = await page
          .getByRole("navigation", { name: (path === "/" ? en : pt).nav.sections })
          .evaluate((el) => el.getBoundingClientRect().bottom);

        const projects = page.locator("#work article");
        await expect(projects).toHaveCount(3);
        for (const project of await projects.all()) {
          await project.evaluate((el) => {
            const top = el.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top: top + 200, behavior: "instant" });
          });
          for (const column of await project.locator(":scope > div > div").all()) {
            const box = await column.evaluate((el) => {
              const { top, bottom } = el.getBoundingClientRect();
              return { top, bottom };
            });
            expect(box.top).toBeGreaterThanOrEqual(navBottom);
            expect(box.bottom).toBeLessThanOrEqual(height);
          }
        }
      });
    }
  }
});

test.describe("mobile", () => {
  test.skip(({ isMobile }) => !isMobile, "static layout on phones");

  test("screenshots are static and scroll hints are hidden", async ({ page }) => {
    const phone = page.viewportSize()!;
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await expectShowcaseRunning(page);

    await page.setViewportSize(phone);
    const { project, shot } = firstProject(page);
    await expect(page.getByText(en.work.note)).toBeHidden();
    await expect(page.getByText(en.work.scrollHint)).toHaveCount(3);
    for (const hint of await page.getByText(en.work.scrollHint).all()) {
      await expect(hint).toBeHidden();
    }
    await expect(shot).toHaveCSS("transform", "none");
    await scrollIntoProject(page, 100);
    await nextFrames(page);
    await expect(shot).toHaveCSS("transform", "none");
    const screens = await project.evaluate((el) => el.clientHeight / window.innerHeight);
    expect(screens).toBeLessThan(2);
  });
});
