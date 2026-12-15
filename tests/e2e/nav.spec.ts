import { expect, test, type Page } from "@playwright/test";
import { en } from "../../src/content/en";
import { pt } from "../../src/content/pt";
import { SECTION_IDS } from "../../src/i18n/config";

test.skip(({ isMobile }) => isMobile, "desktop nav only");

function sectionsNav(page: Page) {
  return page.getByRole("navigation", { name: en.nav.sections });
}

function activeLink(page: Page) {
  return page.locator('[aria-current="location"]');
}

/** How far the thumb's edges are from the active link's, in px. */
function thumbOffset(page: Page) {
  return sectionsNav(page).evaluate((nav) => {
    const thumb = nav.querySelector("[data-thumb]")?.getBoundingClientRect();
    const link = nav.querySelector('[aria-current="location"]')?.getBoundingClientRect();
    if (!thumb || !link || thumb.width === 0) return Infinity;
    return Math.max(Math.abs(thumb.left - link.left), Math.abs(thumb.right - link.right));
  });
}

function sectionTop(page: Page, id: string) {
  return page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top);
}

/** Waits until the page has scrolled to the section and stopped, then returns its top. */
async function settledTop(page: Page, id: string) {
  const limit = await page.evaluate(() => window.innerHeight * 0.35);
  let previous = Infinity;
  await expect
    .poll(async () => {
      const top = await sectionTop(page, id);
      const settled = top < limit && top === previous;
      previous = top;
      return settled;
    })
    .toBe(true);
  return previous;
}

declare global {
  interface Window {
    motion: { scroll: number[]; thumb: number[] };
  }
}

/** Records, frame by frame from the start of every page load, where the page and the thumb are. */
async function recordMotion(page: Page) {
  await page.addInitScript(() => {
    window.motion = { scroll: [], thumb: [] };
    const record = () => {
      window.motion.scroll.push(window.scrollY);
      const thumb = document.querySelector("[data-thumb]");
      if (thumb) window.motion.thumb.push(thumb.getBoundingClientRect().left);
      requestAnimationFrame(record);
    };
    requestAnimationFrame(record);
  });
}

/** Recorded scroll positions strictly between where the page started and where it is now. */
function animatedPositions(page: Page) {
  return page.evaluate(() => {
    const { scroll } = window.motion;
    const [from, to] = [scroll[0], window.scrollY].sort((a, b) => a - b);
    return scroll.filter((y) => y > from + 1 && y < to - 1);
  });
}

/** The furthest the thumb has been from the link that is active now, in px. */
function thumbTravel(page: Page) {
  return page.evaluate(() => {
    const link = document.querySelector('[aria-current="location"]')!.getBoundingClientRect();
    const { thumb } = window.motion;
    // the thumb never showed up: that is not the same as staying put
    if (thumb.length === 0) return Infinity;
    return Math.max(...thumb.map((left) => Math.abs(left - link.left)));
  });
}

async function expectLandedDirectly(page: Page, id: "journey" | "contact", label: string) {
  await settledTop(page, id);
  await expect(activeLink(page)).toHaveText(label);
  await page.waitForLoadState("load");
  // long enough for an animation started at load to show up in the recording
  await page.waitForTimeout(500);
  expect(await animatedPositions(page)).toEqual([]);
  expect(await thumbTravel(page)).toBeLessThan(1);
}

test("highlights the section being viewed", async ({ page }) => {
  await page.goto("/");
  for (const id of SECTION_IDS) {
    await page
      .locator(`#${id}`)
      .evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
    await expect(activeLink(page)).toHaveText(en.nav[id]);
    await expect.poll(() => thumbOffset(page)).toBeLessThan(1);
  }
});

// the taller the screen, the harder it is for the last section to reach the line
for (const [width, height] of [
  [1440, 1400],
  [1080, 1920],
  [390, 844],
]) {
  test(`contact is the active section at the bottom of a ${width}x${height} page`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() =>
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }),
    );
    await expect(activeLink(page)).toHaveText(en.nav.contact);
    // the bottom was reached: all of the footer shows, give or take a fraction of a pixel
    await expect(page.getByRole("contentinfo")).toBeInViewport({ ratio: 0.98 });
  });
}

test("clicking a section link goes to that section", async ({ page }) => {
  await page.goto("/");
  await sectionsNav(page).getByRole("link", { name: en.nav.journey }).click();
  await expect(page).toHaveURL(/\/#journey$/);
  await expect(page.locator("#journey").getByRole("heading").first()).toBeInViewport();
  await expect(activeLink(page)).toHaveText(en.nav.journey);
});

test("deep link lands below nav", async ({ page }) => {
  await page.goto("/#journey");
  const top = await settledTop(page, "journey");
  const navBottom = await sectionsNav(page).evaluate((el) => el.getBoundingClientRect().bottom);
  expect(top).toBeGreaterThanOrEqual(navBottom - 1);
  expect(top).toBeLessThanOrEqual(navBottom + 60);
  await expect(activeLink(page)).toHaveText(en.nav.journey);
});

test("a fresh deep link lands without animation", async ({ page }) => {
  await recordMotion(page);
  await page.goto("/#journey");
  await expectLandedDirectly(page, "journey", en.nav.journey);
});

test("the language switch lands without animation", async ({ page }) => {
  await recordMotion(page);
  await page.goto("/");
  await page
    .locator("#contact")
    .evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect(activeLink(page)).toHaveText(en.nav.contact);
  await page.getByRole("link", { name: "PT", exact: true }).click();
  await expect(page).toHaveURL(/\/pt#contact$/);
  await expectLandedDirectly(page, "contact", pt.nav.contact);
});

for (const { reducedMotion, animated } of [
  { reducedMotion: "no-preference", animated: true },
  { reducedMotion: "reduce", animated: false },
] as const) {
  test(`in-page jumps ${animated ? "animate" : "do not animate"} with reduced motion: ${reducedMotion}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion });
    await recordMotion(page);
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-scroll-behavior", "smooth");
    await expect(html).toHaveCSS("scroll-behavior", animated ? "smooth" : "auto");

    const heroCta = page.getByRole("link", { name: en.hero.ctaWork });
    const navLink = sectionsNav(page).getByRole("link", { name: en.nav.journey });
    for (const { link, id } of [
      { link: heroCta, id: "work" },
      { link: navLink, id: "journey" },
    ]) {
      await page.evaluate(() => {
        window.motion.scroll = [window.scrollY];
      });
      await link.click();
      await settledTop(page, id);
      expect((await animatedPositions(page)).length > 0).toBe(animated);
    }
  });
}

test("thumb follows the active link through font loading and resize", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect.poll(() => thumbOffset(page)).toBeLessThan(1);

  // below 900px the links get smaller
  await page.setViewportSize({ width: 800, height: 900 });
  await expect.poll(() => thumbOffset(page)).toBeLessThan(1);
});

test("thumb shrinks away when the active link is hidden", async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto("/");
  await expect.poll(() => thumbOffset(page)).toBeLessThan(1);
  await page
    .locator("#about")
    .evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect(activeLink(page)).toHaveText(en.nav.about);
  await expect
    .poll(() => page.locator("[data-thumb]").evaluate((el) => el.getBoundingClientRect().width))
    .toBe(0);
});

test("language switch keeps section", async ({ page }) => {
  await page.goto("/");
  await page
    .locator("#contact")
    .evaluate((el) => el.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect(activeLink(page)).toHaveText(en.nav.contact);
  await page.getByRole("link", { name: "PT", exact: true }).click();
  await expect(page).toHaveURL(/\/pt#contact$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
  await expect(page.locator("#contact")).toBeInViewport();
});
